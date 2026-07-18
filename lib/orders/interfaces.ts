import { ObjectId } from "mongodb";
import { HubDocument } from "../hubs/interfaces";
import { ServiceDocument } from "../services/interfaces";
import { PaymentDocument} from "../payments/interfaces";

export enum OrderStatus {
    PENDING = "PENDING",
    IN_TRANSIT = "IN_TRANSIT",
    DELIVERED = "AWAITING_PICKUP",
    CANCELLED = "CANCELLED",
}
export interface OrderDocument {
  _id?: ObjectId;
  senderEmail: string;
  trackingId: string;
  receiverEmail: string;
  fromHubCode: string;
  destinationHubCode: string;
  serviceTierId: string;
  weightKg: number;
  distanceKm: number;
  imageUrls: string[];
  cost: number;
  status: OrderStatus;
  isPaid: boolean; // <-- Added flag context
  createdAt: Date;
  updatedAt: Date;
}

export interface PopulatedOrderDocument extends Omit<OrderDocument, "serviceTierId"> {
  fromHub: HubDocument | null;
  destinationHub: HubDocument | null;
  serviceTier: ServiceDocument | null;
  serviceTierId: string;
  payment: PaymentDocument | null;
}

export interface IOrdersRepository {
  findById(id: string): Promise<PopulatedOrderDocument | null>;
  listByUser(email: string): Promise<PopulatedOrderDocument[]>;
  create(data: Omit<OrderDocument, "_id">): Promise<OrderDocument>;
  updateStatus(id: string, status: OrderStatus): Promise<boolean>;
  updatePaymentStatus(id: string, isPaid: boolean): Promise<boolean>; // <-- Added engine signature
  findByTrackingId(trackingId: string): Promise<PopulatedOrderDocument | null>;
}

