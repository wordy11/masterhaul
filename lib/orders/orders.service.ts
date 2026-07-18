import { Db } from "mongodb";
import { OrdersRepository } from "./orders.repository";
import { OrderDocument, OrderStatus } from "./interfaces";
import { UserService } from "../auth/user.service";
import { HubService } from "../hubs/hubs.service";
import { ServiceService } from "../services/services.service";
import * as crypto from "crypto";

export interface Milestone {
  id: string;
  title: string;
  description: string;
  status: "COMPLETED" | "CURRENT" | "UPCOMING";
  timestamp: string | null;
}

// Intercept output structure to natively provide tracking timelines
export interface OrderWithMilestones extends OrderDocument {
  milestones: Milestone[];
}

export class OrderService {
  private userService: UserService;
  private hubService: HubService;
  private serviceService: ServiceService;
  private ordersRepo: OrdersRepository;

  constructor(db: Db) {
    this.userService = new UserService(db);
    this.hubService = new HubService(db);
    this.serviceService = new ServiceService(db);
    this.ordersRepo = new OrdersRepository(db);
  }

  /**
   * Calculates the great-circle distance between two points on a sphere 
   * using their latitudes and longitudes (Haversine formula).
   */
  private calculateHaversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const EARTH_RADIUS_KM = 6371; // Earth's mean radius

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const rLat1 = lat1 * Math.PI / 180;
    const rLat2 = lat2 * Math.PI / 180;

    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(rLat1) * Math.cos(rLat2) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
      
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return EARTH_RADIUS_KM * c;
  }

  /**
   * Generates custom progressive tracking milestones based on order states and distance constraints
   */
  private computeMilestones(status: OrderStatus, createdAt: Date, updatedAt: Date, distanceKm: number): Milestone[] {
    const createdTime = new Date(createdAt).getTime();
    const updatedTime = new Date(updatedAt).getTime();
    const now = Date.now();
    
    // Average transport speed baseline (~140 km/h) to create a plausible transit time delta
    const transitSpeedKmh = 140;
    const computedDurationMs = (distanceKm / transitSpeedKmh) * 60 * 60 * 1000;

    const timelineConfig = [
      {
        id: "01",
        title: "MANIFEST SECURED",
        description: "Digital verification signature attached to genesis payload block.",
        getTime: () => createdTime
      },
      {
        id: "02",
        title: "ARMORED TRANSFER TO NODE",
        description: "Physical package moved into secure holding at originating perimeter base.",
        getTime: () => createdTime + (15 * 60 * 1000) // Happens 15 minutes post-manifest
      },
      {
        id: "03",
        title: "IN_TRANSIT // AIR ESCORT",
        description: "Cross-border flight plan active. Scanning transit airspace for anomalies.",
        getTime: () => (status === OrderStatus.IN_TRANSIT || status === OrderStatus.DELIVERED) ? updatedTime : null
      },
      {
        id: "04",
        title: "DESTINATION ARRIVAL",
        description: "Cargo safely offloaded into terminal lockbox array. Awaiting target clearance.",
        getTime: () => status === OrderStatus.DELIVERED ? updatedTime - (12 * 60 * 1000) : null // 12 mins before final handoff
      },
      {
        id: "05",
        title: "FINAL DISCHARGE COMPLETED",
        description: "Handover authorized via biometric confirmation token.",
        getTime: () => status === OrderStatus.DELIVERED ? updatedTime : null
      }
    ];

    // Determine state position indexes
    let currentActiveIndex = 0;
    if (status === OrderStatus.IN_TRANSIT) currentActiveIndex = 2;
    if (status === OrderStatus.DELIVERED) currentActiveIndex = 4;
    if (status === OrderStatus.CANCELLED) currentActiveIndex = -1;

    return timelineConfig.map((step, idx) => {
      let stepStatus: "COMPLETED" | "CURRENT" | "UPCOMING" = "UPCOMING";
      let estimatedTime: number | null = step.getTime();

      if (currentActiveIndex === -1) {
        stepStatus = "UPCOMING"; 
      } else if (idx < currentActiveIndex) {
        stepStatus = "COMPLETED";
      } else if (idx === currentActiveIndex) {
        stepStatus = "CURRENT";
        if (!estimatedTime) estimatedTime = now;
      }

      // Safeguard against time overflow clipping ahead of actual system time clock
      if (estimatedTime && estimatedTime > now) {
        estimatedTime = now - (2 * 60 * 1000);
      }

      return {
        id: step.id,
        title: step.title,
        description: step.description,
        status: stepStatus,
        timestamp: estimatedTime && (stepStatus === "COMPLETED" || stepStatus === "CURRENT")
          ? new Date(estimatedTime).toISOString()
          : null
      };
    });
  }

  private generateTrackingCode(): string {
    const today = new Date();
    const dateStamp = today.toISOString().slice(0, 10).replace(/-/g, "");
    const uniqueSalt = crypto.randomBytes(2).toString("hex").toUpperCase();
    return `TRK-${dateStamp}-${uniqueSalt}`;
  }

  async getMyOrders(sessionCookie: string | undefined): Promise<OrderWithMilestones[]> {
    const user = await this.userService.resolveIdentityFromEnvelope(sessionCookie);
    const orders = await this.ordersRepo.listByUser(user.email);
    
    return orders.map(order => ({
      ...order,
      milestones: this.computeMilestones(order.status, order.createdAt, order.updatedAt, order.distanceKm || 100)
    }));
  }

  async trackOrderHandle(trackingId: string): Promise<OrderWithMilestones> {
    const order = await this.ordersRepo.findByTrackingId(trackingId);
    if (!order) throw new Error("ERR_LOGISTICS_TRACKING_NOT_FOUND");
    
    return {
      ...order,
      milestones: this.computeMilestones(order.status, order.createdAt, order.updatedAt, order.distanceKm || 100)
    };
  }

  async placeOrder(
    sessionCookie: string | undefined,
    payload: { 
      receiverEmail: string; 
      fromHubId: string; 
      destinationHubId: string; 
      serviceTierId: string; 
      weightKg: number; 
      imageUrls: string[];
    }
  ): Promise<OrderDocument> {
    // 1. Resolve identity context
    const sender = await this.userService.resolveIdentityFromEnvelope(sessionCookie);

    // 2. Resolve logistics routing nodes explicitly
    const sourceHub = await this.hubService.getHubById(sessionCookie, payload.fromHubId);
    const destHub = await this.hubService.getHubById(sessionCookie, payload.destinationHubId);
    if (!sourceHub || !destHub) {
      throw new Error("ERR_LOGISTICS_INVALID_HUBS");
    }

    // 3. Fallback check to ensure the target hub documents actually possess coordinate values
    if (
      sourceHub.mapCordinates.lat === undefined || sourceHub.mapCordinates.lng === undefined ||
      destHub.mapCordinates.lat === undefined || destHub.mapCordinates.lng === undefined
    ) {
      throw new Error("ERR_LOGISTICS_MISSING_COORDINATES");
    }

    // 4. Resolve service tier constraints
    const service = await this.serviceService.getService(payload.serviceTierId);
    if (!service) {
      throw new Error("ERR_LOGISTICS_INVALID_TIER");
    }

    // 5. Enforce weight constraints
    if (payload.weightKg <= 0) {
      throw new Error("ERR_VAL_INVALID_METRICS");
    }

    // 6. Dynamically compute the geospatial distance using backend coordinates
    const calculatedDistanceKm = this.calculateHaversineDistance(
      sourceHub.mapCordinates.lat,
      sourceHub.mapCordinates.lng,
      destHub.mapCordinates.lat,
      destHub.mapCordinates.lng
    );

    // 7. Compute billing matrices based on backend-calculated distance
    const calculatedCost = (payload.weightKg * service.ratePerKg) + (calculatedDistanceKm * service.ratePerKm);

    // 8. Commit to transactional database repo
    return await this.ordersRepo.create({
      trackingId: this.generateTrackingCode(),
      senderEmail: sender.email,
      receiverEmail: payload.receiverEmail.toLowerCase().trim(),
      fromHubCode: sourceHub.code,       
      destinationHubCode: destHub.code,  
      serviceTierId: payload.serviceTierId,
      weightKg: payload.weightKg,
      distanceKm: Number(calculatedDistanceKm.toFixed(2)), 
      cost: Number(calculatedCost.toFixed(2)),
      status: "PENDING" as OrderStatus, // Updated to match your actual strict enum parameters
      isPaid: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      imageUrls: payload.imageUrls,
    });
  }

  async updateOrderStatus(sessionCookie: string | undefined, orderId: string, status: OrderStatus): Promise<void> {
    // await this.userService.resolveIdentityFromEnvelope(sessionCookie);
    const success = await this.ordersRepo.updateStatus(orderId, status);
    if (!success) throw new Error("ERR_SYS_MUTATION_MISSED");
  }

  async settleOrderPayment(sessionCookie: string | undefined, orderId: string, isPaid: boolean): Promise<void> {
    await this.userService.resolveIdentityFromEnvelope(sessionCookie);
    const success = await this.ordersRepo.updatePaymentStatus(orderId, isPaid);
    if (!success) throw new Error("ERR_SYS_MUTATION_MISSED");
  }
}