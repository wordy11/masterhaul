import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { OrderService } from "@/lib/orders/orders.service";
import { after } from "next/server";
import { MailerFactory } from "@/lib/emails/factory";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

/**
 * PUT /api/orders/[id]/status
 * Progresses an order's physical location status
 */
export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const sessionCookie =
      request.cookies.get("mh_session_token")?.value;

    const body = await request.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json(
        {
          error:
            "Validation Constraint: Target 'status' mutation string parameter missing.",
        },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();
    const orderService = new OrderService(db);

    await orderService.updateOrderStatus(
      sessionCookie,
      id,
      status
    );

    const order = await orderService.trackOrderHandle(id);

    if (order !== null) {
      after(async () => {
        console.log(status);

        let subject;
        let templateName;

        switch (status) {
          case "AWAITING_PICKUP":
            templateName = "order-awaiting-pickup";
            subject =
              "Handover Authorized & Awaiting Final Discharge";
            break;

          default:
            subject = "Cargo In Transit";
            templateName = "order-in-transit";
        }

        await MailerFactory.getMailer().sendDynamicEmail({
          to: order.receiverEmail,
          subject,
          templateName,
          bindings: {
            TrackingID: order.trackingId,
            Weigth: order.weightKg,
            Distance: order.distanceKm,
            Temprature: "28°C",
            TrackingLink: `${process.env.NEXT_PUBLIC_APP_URL}/tracking?id=${order.trackingId}`,
          },
        });
      });
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Order logistics profile mutation committed successfully.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    if (
      error.message === "ERR_AUTH_INVALID_SESSION" ||
      error.message === "ERR_AUTH_IDENTITY_ABSENT"
    ) {
      return NextResponse.json(
        {
          error:
            "Access Denied: Missing valid session credentials.",
        },
        { status: 401 }
      );
    }

    if (error.message === "ERR_SYS_MUTATION_MISSED") {
      return NextResponse.json(
        {
          error:
            "Not Found: Target record locator index matches zero instances.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        error:
          "Internal operational matrix state exception caught.",
      },
      { status: 500 }
    );
  }
}