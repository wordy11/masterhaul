import { ObjectId } from "mongodb";

export interface PaymentDocument {
  _id?: ObjectId;
  trackingId: string;        // Tied to the corresponding Order
  currency: string;          // e.g., "USDT", "USDC", "ETH"
  network: string;           // e.g., "TRC20", "ERC20", "SOLANA"
  transactionId: string;     // On-chain Tx Hash / Ref ID
  amount: number;            // Total price payload billed
  payerWallet: string;       // Originating user crypto address
  paymentWallet: string;     // Your system's receiving corporate vault address
  verified: boolean;         // Managed by admin matching routines
  createdAt: Date;
  updatedAt: Date;
}

export interface IPaymentsRepository {
  create(data: Omit<PaymentDocument, "_id" | "createdAt" | "updatedAt">): Promise<PaymentDocument>;
  findByTransactionId(transactionId: string): Promise<PaymentDocument | null>;
  findByTrackingId(trackingId: string): Promise<PaymentDocument | null>;
  markAsVerified(id: string): Promise<boolean>;
  listPending(): Promise<PaymentDocument[]>;
}