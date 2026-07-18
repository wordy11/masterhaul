import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { OrderService } from "@/lib/orders/orders.service"; // Adjust this import relative path if needed 
import { after } from 'next/server'; 
import { MailerFactory } from "@/lib/emails/factory";

/**
 * GET /api/orders
 * Retrieves all orders belonging to or associated with the logged-in operator.
 */
export async function GET(request: NextRequest) {
  try {
    // 1. Extract session envelope context from client request cookies
    const sessionCookie = request.cookies.get("mh_session_token")?.value;

    // 2. Initialize database cluster and link to domain execution services
    const { db } = await connectToDatabase();
    const orderService = new OrderService(db);

    // 3. Request filtered workspace ledger array list
    const userOrdersList = await orderService.getMyOrders(sessionCookie);
    
    return NextResponse.json(userOrdersList, { status: 200 });
  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION" || error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json(
        { error: "Access Denied: Session credentials missing or validation failed." }, 
        { status: 401 }
      );
    }
    
    return NextResponse.json(
      { error: "Internal processing engine fault parsing transaction ledger tables." }, 
      { status: 500 }
    );
  }
}

/**
 * POST /api/orders
 * Submits and processes a brand new freight payload order transaction matrix.
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Extract context verification credentials
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    
    // 2. Parse payload frame directly from incoming text request stream
    const body = await request.json();
    const { receiverEmail, fromHubId, destinationHubId, serviceTierId, weightKg, imageUrls } = body;

    // 3. Structural validation check gate
    if (!receiverEmail || !fromHubId || !destinationHubId || !serviceTierId || weightKg === undefined ) {
      return NextResponse.json(
        { error: "Validation Failure: Missing critical tracking properties inside input frame." }, 
        { status: 400 }
      );
    }

    // 4. Initialize storage engine framework links
    const { db } = await connectToDatabase();
    const orderService = new OrderService(db);

    // 5. Commit operational transaction pipeline write block to database cluster
    const finalizedOrderRecord = await orderService.placeOrder(sessionCookie, {
      receiverEmail,
      fromHubId,
      destinationHubId,
      serviceTierId,
      weightKg: Number(weightKg),
      imageUrls: body.imageUrls || [],
    });
    
    after(async () => {
    // This runs after the user receives their HTTP 200 OK status
      await MailerFactory.getMailer().sendDynamicEmail(
        {
          to: receiverEmail.trim().toLowerCase(),
          subject: "Logistics Node Order Confirmation",
          templateName: "order-placed",
          bindings: { 
            TrackingID: finalizedOrderRecord.trackingId,
            Distance: finalizedOrderRecord.distanceKm,
            Weigth: finalizedOrderRecord.weightKg,
            Price: finalizedOrderRecord.cost,
            TrackingLink: `${process.env.NEXT_PUBLIC_APP_URL}/tracking?id=${finalizedOrderRecord.trackingId}`,
          },
        }
      )
    });

    // 6. Return success schema with brand new generated tracking codes
    return NextResponse.json(
      { success: true, data: finalizedOrderRecord }, 
      { status: 201 }
    );
  } catch (error: any) {
    // Graceful exception capture filtering
    if (error.message === "ERR_AUTH_INVALID_SESSION" || error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json(
        { error: "Access Denied: Unauthorized account operations signature rejected." }, 
        { status: 401 }
      );
    }

    if (
      error.message === "ERR_LOGISTICS_INVALID_HUBS" || 
      error.message === "ERR_LOGISTICS_INVALID_TIER" || 
      error.message === "ERR_VAL_INVALID_METRICS"
    ) {
      return NextResponse.json(
        { error: `Validation Constraints Blocked Processing: ${error.message}` }, 
        { status: 400 }
      );
    }

    console.log(error);
    return NextResponse.json(
      { error: "Internal crash encountered modifying transactional database indexes." }, 
      { status: 500 }
    );
  }
}