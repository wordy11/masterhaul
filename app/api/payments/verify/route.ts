import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { PaymentsService } from "@/lib/payments/payments.service";
import { OrderService} from "@/lib/orders/orders.service"
import { after } from 'next/server'; 
import { MailerFactory } from "@/lib/emails/factory";

export async function PATCH(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    const jsonBody = await request.json(); // Expects { "paymentId": "..." }

    const { db } = await connectToDatabase();
    const paymentsService = new PaymentsService(db);

    const payment = await paymentsService.verifyPaymentSnapshot(sessionCookie, jsonBody.paymentId);
    if (!payment) throw new Error("ERR_PAYMENT_NOT_FOUND_OR_VERIFIED");

    const orderService = new OrderService(db);
    const order = await orderService.trackOrderHandle(payment.trackingId);
    if (order !== null) {
        after(async () => {
    // This runs after the user receives their HTTP 200 OK status
          await MailerFactory.getMailer().sendDynamicEmail(
            {
              to: order.receiverEmail,
              subject: "Payment Verified",
              templateName: "order-paid",
              bindings: { 
                TransactionRefrence: payment.transactionId,
                TrackingID: payment.trackingId,
                CurrencySymbol: payment.currency,
                CurrencyNetwork: payment.network,
                Price: payment.amount,
                WalletAddress: payment.paymentWallet,
                TrackingLink: `${process.env.NEXT_PUBLIC_APP_URL}/tracking?id=${order.trackingId}`,
              },
            }
          )
        });
    }


    
    

    return NextResponse.json({ success: true, message: "Payment validated and order marked as paid." }, { status: 200 });
  } catch (error: any) {
    if (error.message === "ERR_PAYMENT_NOT_FOUND_OR_VERIFIED") {
      return NextResponse.json({ error: "No pending payment matched this processing tracking token." }, { status: 404 });
    }
    return NextResponse.json({ error: "Internal mutation processing fault." }, { status: 500 });
  }
}

