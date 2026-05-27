import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ServiceService } from "@/lib/services/services.service"; // Adjust path as needed

export async function GET(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    
    const { db } = await connectToDatabase();
    const serviceService = new ServiceService(db);

    const services = await serviceService.getAllServices(sessionCookie);
    return NextResponse.json(services, { status: 200 });
  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION" || error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json({ error: "Access denied: Missing valid credentials." }, { status: 401 });
    }
    return NextResponse.json({ error: "Internal server error occurred while fetching services." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, ratePerKg, ratePerKm, tag } = body;

    // Direct sanity check before passing payload to the processing engine
    if (!title || ratePerKg === undefined || ratePerKm === undefined || !tag) {
      return NextResponse.json({ error: "Required fields missing from payload context." }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const serviceService = new ServiceService(db);

    const newService = await serviceService.createNewService("", {
      title,
      ratePerKg: Number(ratePerKg),
      ratePerKm: Number(ratePerKm),
      tag: tag
    });

    return NextResponse.json({ success: true, data: newService }, { status: 201 });
  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION" || error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json({ error: "Access denied: Missing valid credentials." }, { status: 401 });
    }
    if (error.message === "ERR_VAL_INVALID_TITLE" || error.message === "ERR_VAL_NEGATIVE_RATES") {
      return NextResponse.json({ error: "Validation layout constraints violated." }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal service record creation exception caught." }, { status: 500 });
  }
}