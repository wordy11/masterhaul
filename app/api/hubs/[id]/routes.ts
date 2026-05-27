import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { HubService } from "@/lib/hubs/hubs.service";

interface RouteContext {
  params: {
    id: string;
  };
}

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = context.params;
    const sessionCookie = request.cookies.get("mh_session_token")?.value;

    const { db } = await connectToDatabase();
    const hubService = new HubService(db);

    const hub = await hubService.getHubById(sessionCookie, id);
    return NextResponse.json(hub, { status: 200 });
  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION" || error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json({ error: "Access denied: Missing valid credentials." }, { status: 401 });
    }
    if (error.message === "ERR_SYS_DOCUMENT_ABSENT") {
      return NextResponse.json({ error: "Target hub document identity absent." }, { status: 404 });
    }
    return NextResponse.json({ error: "Internal exception caught serving single hub frame." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = context.params;
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    const body = await request.json();

    const { db } = await connectToDatabase();
    const hubService = new HubService(db);

    // Build modification delta payload wrapper safely
    const updatePayload: any = {};
    const extractableFields = ["code", "name", "country", "continent", "mapCordinates"];
    
    for (const field of extractableFields) {
      if (body[field] !== undefined) {
        updatePayload[field] = body[field];
      }
    }

    const updatedHub = await hubService.modifyHub(sessionCookie, id, updatePayload);

    return NextResponse.json({ 
      success: true, 
      message: "Hub matrix definition successfully committed.", 
      data: updatedHub 
    }, { status: 200 });

  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION" || error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json({ error: "Access denied: Missing valid credentials." }, { status: 401 });
    }
    if (error.message.startsWith("ERR_VAL_")) {
      return NextResponse.json({ error: "Validation tracking updates rejected." }, { status: 400 });
    }
    if (error.message === "ERR_SYS_MUTATION_MISSED") {
      return NextResponse.json({ error: "Target hub document identity absent." }, { status: 404 });
    }
    return NextResponse.json({ error: "Internal hub mutation execution exception caught." }, { status: 500 });
  }
}