import { Db, Collection, ObjectId } from "mongodb";
import { OrderItem, OrderItemDocument, IOrderItemsRepository } from "./interface";

export class OrderItemsRepository implements IOrderItemsRepository {
  private collection: Collection<OrderItemDocument>;

  constructor(db: Db) {
    this.collection = db.collection<OrderItemDocument>("order_items");
  }

  /**
   * Find a specific order item by its unique Hex String ID
   */
  async findById(id: string): Promise<OrderItemDocument | null> {
    try {
      if (!ObjectId.isValid(id)) return null;
      
      const result = await this.collection.findOne({ _id: new ObjectId(id) });
      return result || null;
    } catch (err) {
      console.error("Error finding order item by ID:", err);
      return null;
    }
  }

  /**
   * Find all order items matching a specific tracking identifier 👈 UPDATED TO ARRAY
   */
  async findByTrackingId(trackingId: string): Promise<OrderItemDocument[]> {
    if (!trackingId) return [];
    
    try {
      const cleanTrackingId = trackingId.toUpperCase().trim();
      // Uses find().toArray() to capture all matching records in the collection
      return await this.collection.find({ trackingId: cleanTrackingId }).toArray();
    } catch (err) {
      console.error("Error finding order items by tracking ID:", err);
      return [];
    }
  }

  /**
   * Create and persist a new order item record (allows duplicate trackingIds across different items)
   */
  async create(data: Omit<OrderItem, "_id" | "createdAt" | "updatedAt">): Promise<OrderItemDocument> {
    const now = new Date();
    
    const doc: Omit<OrderItemDocument, "_id"> = {
      desc: data.desc.trim(),
      trackingId: data.trackingId.toUpperCase().trim(),
      createdAt: now,
      updatedAt: now,
    };

    const result = await this.collection.insertOne(doc as OrderItemDocument);
    
    return {
      _id: result.insertedId,
      ...doc,
    } as OrderItemDocument;
  }

  /**
   * Remove a specific order item from the database safely
   */
  async delete(id: string): Promise<boolean> {
    try {
      if (!ObjectId.isValid(id)) return false;

      const result = await this.collection.deleteOne({ _id: new ObjectId(id) });
      return result.deletedCount > 0;
    } catch (err) {
      console.error("Error deleting order item:", err);
      return false;
    }
  }

  /**
   * OPTIONAL ADDITION: Clear all items associated with a tracking identifier
   */
  async deleteByTrackingId(trackingId: string): Promise<number> {
    try {
      if (!trackingId) return 0;
      const cleanTrackingId = trackingId.toUpperCase().trim();
      const result = await this.collection.deleteMany({ trackingId: cleanTrackingId });
      return result.deletedCount;
    } catch (err) {
      console.error("Error deleting items by tracking ID:", err);
      return 0;
    }
  }
}