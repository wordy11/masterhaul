import { NextResponse } from "next/server";
import { OrderItemsService } from "@/lib/items/items.service";
import { connectToDatabase } from "@/lib/mongodb";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET Handler: Fetch a single item by its ID
 */
export async function GET(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    // 1. Establish database context
    const { db } = await connectToDatabase();
    
    const orderItemsService = new OrderItemsService(db);
    const item = await orderItemsService.getItemById(id);

    return NextResponse.json(item, { status: 200 });
  } catch (error: any) {
    if (error.message === "ERR_LOGISTICS_ITEM_NOT_FOUND") {
      return NextResponse.json({ error: "Target order item structure does not exist." }, { status: 404 });
    }
    if (error.message === "ERR_VAL_MISSING_IDENTIFIER") {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "ERR_INTERNAL_SERVER_FAILURE" }, { status: 500 });
  }
}

/**
 * DELETE Handler: Remove an item from the tracking ledger
 */
export async function DELETE(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    // 1. Establish database context
    const { db } = await connectToDatabase();
    
    const orderItemsService = new OrderItemsService(db);
    await orderItemsService.removeItem(id);

    return NextResponse.json({ success: true, message: "Item cleared successfully" }, { status: 200 });
  } catch (error: any) {
    if (error.message === "ERR_LOGISTICS_ITEM_NOT_FOUND") {
      return NextResponse.json({ error: "Cannot delete non-existent tracking item blueprint." }, { status: 404 });
    }
    if (error.message?.startsWith("ERR_SYS_")) {
      return NextResponse.json({ error: "Database rejected operation script update execution." }, { status: 500 });
    }

    return NextResponse.json({ error: "ERR_INTERNAL_SERVER_FAILURE" }, { status: 500 });
  }
}