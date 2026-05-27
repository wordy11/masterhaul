import { Db } from "mongodb";
import { PaymentsRepository } from "./payments.repository";
import { PaymentDocument } from "./interfaces";
import { OrdersRepository } from "../orders/orders.repository";
import { UserService } from "../auth/user.service";
import { PopulatedOrderDocument } from "../orders/interfaces";

export class PaymentsService {
  private paymentsRepo: PaymentsRepository;
  private ordersRepo: OrdersRepository;
  private userService: UserService;

  constructor(db: Db) {
    this.paymentsRepo = new PaymentsRepository(db);
    this.ordersRepo = new OrdersRepository(db);
    this.userService = new UserService(db);
  }

  async submitProofOfPayment(
    sessionCookie: string | undefined,
    payload: {
      trackingId: string;
      currency: string;
      network: string;
      transactionId: string;
      amount: number;
      payerWallet: string;
      paymentWallet: string;
    }
  ): Promise<PaymentDocument> {
    // 1. Verify user identity
    await this.userService.resolveIdentityFromEnvelope(sessionCookie);

    // 2. Prevent identical tx duplicate submission clashes
    const existingTx = await this.paymentsRepo.findByTransactionId(payload.transactionId);
    if (existingTx) throw new Error("ERR_PAYMENT_DUPLICATE_TX");

    // 3. Make sure the target tracking code belongs to an existing order
    const associatedOrder = await this.ordersRepo.findByTrackingId(payload.trackingId);
    if (!associatedOrder) throw new Error("ERR_LOGISTICS_TRACKING_NOT_FOUND");

    // 4. Save the entry
    return await this.paymentsRepo.create({
      ...payload,
      verified: false,
    });
  }

  async verifyPaymentSnapshot(sessionCookie: string | undefined, paymentId: string): Promise<PaymentDocument|null> {
    // Admin check authorization can go here if needed
    // await this.userService.resolveIdentityFromEnvelope(sessionCookie);

    // 1. Fetch the tracking details for this entry
    const pendingPayment = await this.paymentsRepo.findByTrackingId(paymentId);
    if (!pendingPayment) throw new Error("ERR_PAYMENT_NOT_FOUND");
    // 2. Advance verification step
    const successfullyUpdated = await this.paymentsRepo.markAsVerified(pendingPayment._id!.toString());
    if (!successfullyUpdated) throw new Error("ERR_SYS_MUTATION_MISSED");

    // 3. Update the associated Order document status to paid
    const orderDoc = await this.ordersRepo.findByTrackingId(pendingPayment.trackingId);
    if (orderDoc && orderDoc._id) {
      await this.ordersRepo.updatePaymentStatus(orderDoc._id.toString(), true);
    }

    return pendingPayment;
  }
}