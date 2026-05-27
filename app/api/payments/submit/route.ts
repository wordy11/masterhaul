import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { PaymentsService } from "@/lib/payments/payments.service";

export async function POST(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    const jsonBody = await request.json();

    const { db } = await connectToDatabase();
    const paymentsService = new PaymentsService(db);

    const activePaymentRecord = await paymentsService.submitProofOfPayment(sessionCookie, {
      trackingId: jsonBody.trackingId,
      currency: jsonBody.currency,
      network: jsonBody.network,
      transactionId: jsonBody.transactionId,
      amount: Number(jsonBody.amount),
      payerWallet: jsonBody.payerWallet,
      paymentWallet: jsonBody.paymentWallet,
    });

    return NextResponse.json(activePaymentRecord, { status: 201 });
  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION") {
      return NextResponse.json({ error: "Unauthorized session access credentials missing." }, { status: 401 });
    }
    if (error.message === "ERR_PAYMENT_DUPLICATE_TX") {
      return NextResponse.json({ error: "This transaction ID has already been submitted for verification." }, { status: 409 });
    }
    if (error.message === "ERR_LOGISTICS_TRACKING_NOT_FOUND") {
      return NextResponse.json({ error: "No matching order matches the provided tracking ID." }, { status: 404 });
    }
    return NextResponse.json({ error: "Internal payment processing layout exception." }, { status: 500 });
  }
}