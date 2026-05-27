import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { OrderService } from "@/lib/orders/orders.service";
import { computeMilestones } from "@/utils/milestones"; // Adjust this path to where you saved the logic above

interface RouteContext {
  params: Promise<{ code: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { code: trackingCode } = await context.params;
    
    const { db } = await connectToDatabase();
    const orderService = new OrderService(db);

    const activeOrderSnapshot = await orderService.trackOrderHandle(trackingCode);

    if (!activeOrderSnapshot) {
      return NextResponse.json({ error: "No matching tracking tracking indices found." }, { status: 404 });
    }

    // Dynamically calculate and append the progressive milestones data block
    const structuralMilestones = computeMilestones(
      activeOrderSnapshot.status,
      activeOrderSnapshot.createdAt,
      activeOrderSnapshot.updatedAt,
      activeOrderSnapshot.distanceKm || 100 // fallback to 100km default if absent
    );

    // Merge structural data output frame
    const payloadResponse = {
      ...activeOrderSnapshot,
      milestones: structuralMilestones
    };

    return NextResponse.json(payloadResponse, { status: 200 });
  } catch (error: any) {
    if (error.message === "ERR_LOGISTICS_TRACKING_NOT_FOUND") {
      return NextResponse.json({ error: "No matching deployment track matched your system index handle." }, { status: 404 });
    }
    return NextResponse.json({ error: "Internal processing tracking matrix exception." }, { status: 500 });
  }
}