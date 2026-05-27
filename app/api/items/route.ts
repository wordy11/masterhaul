import { NextResponse } from "next/server";
import { OrderItemsService } from "@/lib/items/items.service";
import { connectToDatabase } from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Establish database context
    const { db } = await connectToDatabase();
    
    // 2. Initialize service layer stack
    const orderItemsService = new OrderItemsService(db);
    
    // 3. Execute business logic execution block
    const newItem = await orderItemsService.registerItem({
      desc: body.desc,
      trackingId: body.trackingId,
    });

    return NextResponse.json(newItem, { status: 210 });
  } catch (error: any) {
    console.error("API Error in POST /api/order-items:", error);

    // Map your service error signatures to readable API responses
    if (error.message === "ERR_LOGISTICS_TRACKING_COLLISION") {
      return NextResponse.json({ error: "Tracking ID already exists matching another item vector." }, { status: 409 });
    }
    if (error.message?.startsWith("ERR_VAL_")) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "ERR_INTERNAL_SERVER_FAILURE" }, { status: 500 });
  }
}