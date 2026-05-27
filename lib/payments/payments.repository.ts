import { Db, Collection, ObjectId } from "mongodb";
import { PaymentDocument, IPaymentsRepository } from "./interfaces";

export class PaymentsRepository implements IPaymentsRepository {
  private collection: Collection<PaymentDocument>;

  constructor(db: Db) {
    this.collection = db.collection<PaymentDocument>("payments");
  }

  async create(data: Omit<PaymentDocument, "_id" | "createdAt" | "updatedAt">): Promise<PaymentDocument> {
    const now = new Date();
    const doc: PaymentDocument = {
      ...data,
      transactionId: data.transactionId.trim(),
      payerWallet: data.payerWallet.trim(),
      paymentWallet: data.paymentWallet.trim(),
      verified: false,
      createdAt: now,
      updatedAt: now,
    };

    const result = await this.collection.insertOne(doc);
    return { _id: result.insertedId, ...doc };
  }

  async findByTransactionId(transactionId: string): Promise<PaymentDocument | null> {
    return await this.collection.findOne({ transactionId: transactionId.trim() });
  }

  async findByTrackingId(trackingId: string): Promise<PaymentDocument | null> {
    return await this.collection.findOne({ trackingId: trackingId.trim() });
  }

  async markAsVerified(id: string): Promise<boolean> {
    try {
      const result = await this.collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: { verified: true, updatedAt: new Date() } }
      );
      return result.matchedCount > 0;
    } catch {
      return false;
    }
  }

  async listPending(): Promise<PaymentDocument[]> {
    return await this.collection.find({ verified: false }).sort({ createdAt: -1 }).toArray();
  }
}