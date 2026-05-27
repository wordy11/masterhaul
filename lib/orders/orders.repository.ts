import { Db, Collection, ObjectId } from "mongodb";
import { OrderDocument, PopulatedOrderDocument, IOrdersRepository, OrderStatus } from "./interfaces";
import { error } from "next/dist/build/output/log";

export class OrdersRepository implements IOrdersRepository {
  private collection: Collection<OrderDocument>;

  constructor(db: Db) {
    this.collection = db.collection<OrderDocument>("orders");
  }

  /**
   * Reusable aggregation stages to join Hubs and Services
   */
  /**
   * Reusable aggregation stages to join Hubs, Services, Payments, and Order Items
   */
  /**
   * Reusable aggregation stages to join Hubs, Services, Payments, and ALL matching Order Items
   */
  private getLookupPipeline(): any[] {
    return [
      // 1. Convert serviceTierId string to ObjectId format
      {
        $addFields: {
          serviceTierObjectId: { $toObjectId: "$serviceTierId" }
        }
      },
      // 2. Lookup Source Hub from 'hubs' via alpha code
      {
        $lookup: {
          from: "hubs",
          localField: "fromHubCode",
          foreignField: "code",
          as: "fromHubArray"
        }
      },
      // 3. Lookup Destination Hub from 'hubs' via alpha code
      {
        $lookup: {
          from: "hubs",
          localField: "destinationHubCode",
          foreignField: "code",
          as: "destinationHubArray"
        }
      },
      // 4. Lookup Service Tier from 'services' collection
      {
        $lookup: {
          from: "services",
          localField: "serviceTierObjectId",
          foreignField: "_id",
          as: "serviceTierArray"
        }
      },
      // 5. Lookup Payment Records from the 'payments' collection via Tracking ID
      {
        $lookup: {
          from: "payments",
          localField: "trackingId",       
          foreignField: "trackingId",     
          as: "paymentArray"
        }
      },
      // 5b. Lookup Order Items from 'order_items' collection via Tracking ID (Returns Array)
      {
        $lookup: {
          from: "order_items",
          localField: "trackingId",
          foreignField: "trackingId",
          as: "orderItemArray"
        }
      },
      // 6. Project/Flatten properties securely
      {
        $addFields: {
          fromHub: { $ifNull: [{ $arrayElemAt: ["$fromHubArray", 0] }, null] },
          destinationHub: { $ifNull: [{ $arrayElemAt: ["$destinationHubArray", 0] }, null] },
          serviceTier: { $ifNull: [{ $arrayElemAt: ["$serviceTierArray", 0] }, null] },
          payment: { $ifNull: [{ $arrayElemAt: ["$paymentArray", 0] }, null] },
          // 👈 CHANGED: Keeps the array intact. Preserves an empty array [] if no items match.
          orderItems: { $ifNull: ["$orderItemArray", []] } 
        }
      },
      // 7. Clean up tracking execution pipeline references
      {
        $project: {
          serviceTierObjectId: 0,
          fromHubArray: 0,
          destinationHubArray: 0,
          serviceTierArray: 0,
          paymentArray: 0,
          orderItemArray: 0 
        }
      }
    ];
  }

  async findById(id: string): Promise<PopulatedOrderDocument | null> {
    try {
      const pipeline = [
        { $match: { _id: new ObjectId(id) } },
        ...this.getLookupPipeline()
      ];
      const results = await this.collection.aggregate<PopulatedOrderDocument>(pipeline).toArray();
      return results[0] || null;
    } catch {
      return null;
    }
  }

  async findByTrackingId(trackingId: string): Promise<PopulatedOrderDocument | null> {
    if (!trackingId) return null;
    const pipeline = [
      { $match: { trackingId: trackingId.toUpperCase().trim() } },
      ...this.getLookupPipeline()
    ];
    const results = await this.collection.aggregate<PopulatedOrderDocument>(pipeline).toArray();
    return results[0] || null;
  }

  async listByUser(email: string): Promise<PopulatedOrderDocument[]> {
    const cleanEmail = email.toLowerCase().trim();
    const pipeline = [
      {
        $match: {
          $or: [
            { senderEmail: cleanEmail },
            { receiverEmail: cleanEmail }
          ]
        }
      },
      { $sort: { createdAt: -1 } },
      ...this.getLookupPipeline()
    ];
    return await this.collection.aggregate<PopulatedOrderDocument>(pipeline).toArray();
  }

  async create(data: Omit<OrderDocument, "_id">): Promise<OrderDocument> {
    const now = new Date();
    const doc = {
      ...data,
      senderEmail: data.senderEmail.toLowerCase().trim(),
      receiverEmail: data.receiverEmail.toLowerCase().trim(),
      isPaid: data.isPaid ?? false,
      createdAt: now,
      updatedAt: now,
    };
    const result = await this.collection.insertOne(doc as OrderDocument);
    return { _id: result.insertedId, ...doc } as OrderDocument;
  }

  async updateStatus(id: string, status: OrderStatus): Promise<boolean> {
    try {
      const result = await this.collection.updateOne(
        { trackingId: id },
        { $set: { status, updatedAt: new Date() } }
      );
      return result.matchedCount > 0;
    } catch {
      console.log(error)
      return false;
    }
  }

  async updatePaymentStatus(id: string, isPaid: boolean): Promise<boolean> {
    try {
      const result = await this.collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: { isPaid, updatedAt: new Date() } }
      );
      return result.matchedCount > 0;
    } catch {
      return false;
    }
  }
}