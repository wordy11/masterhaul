import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { HubService } from "@/lib/hubs/hubs.service";

export async function GET(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    
    // Extract query search constraints from URL payload context
    const { searchParams } = new URL(request.url);
    const continent = searchParams.get("continent");

    const { db } = await connectToDatabase();
    const hubService = new HubService(db);

    let hubs;
    if (continent) {
      // Fetch filtered subset array
      hubs = await hubService.getHubsByContinent(sessionCookie, continent);
    } else {
      // Fallback configuration context to fetch all nodes
      hubs = await hubService.getAllHubs(sessionCookie);
    }

    return NextResponse.json(hubs, { status: 200 });
  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION" || error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json({ error: "Access denied: Missing valid credentials." }, { status: 401 });
    }
    if (error.message === "ERR_VAL_INVALID_CONTINENT") {
      return NextResponse.json({ error: "Validation constraints violated on query input matrix." }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal server exception caught filtering hub arrays." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    const body = await request.json();
    const { code, name, country, continent, mapCordinates } = body;

    if (!code || !name || !country || !continent || !mapCordinates) {
      return NextResponse.json({ error: "Required fields missing from payload layout structure." }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const hubService = new HubService(db);

    const newHub = await hubService.createNewHub(sessionCookie, {
      code,
      name,
      country,
      continent,
      mapCordinates
    });

    return NextResponse.json({ success: true, data: newHub }, { status: 201 });
  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION" || error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json({ error: "Access denied: Missing valid credentials." }, { status: 401 });
    }
    if (error.message.startsWith("ERR_VAL_")) {
      return NextResponse.json({ error: "Validation constraints violated on input matrix." }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal hub transaction processing exception caught." }, { status: 500 });
  }
}