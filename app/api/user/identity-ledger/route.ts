import { NextRequest, NextResponse } from "next/server";
// Import your service instantiation context path here
import { UserService } from "@/lib/auth/user.service"; 

import { connectToDatabase } from "@/lib/mongodb";

export async function POST(request: NextRequest) {
  try {
    // 1. Extract session state data from request cookies
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    if (!sessionCookie || !sessionCookie.startsWith("mh_jwt_envelope_")) {
      return NextResponse.json({ error: "Access denied: Missing valid credentials." }, { status: 401 });
    }

    // 2. Parse and unpack incoming json transport arrays
    const body = await request.json();
    const { documentType, frontImage, backImage } = body;

    // 3. Syntactic validation guarding boundaries
    if (!documentType || !frontImage) {
      return NextResponse.json(
        { message: "MALFORMED_PAYLOAD_PARAMETERS: Missing front matrix or type scope." },
        { status: 420 }
      );
    }

    if (documentType === "DRIVERS_LICENSE" && !backImage) {
      return NextResponse.json(
        { message: "MALFORMED_PAYLOAD_PARAMETERS: Driver's license requires reverse core buffers." },
        { status: 420 }
      );
    }

    const { db } = await connectToDatabase();
    const userService = new UserService(db);

    // 4. Delegate to updated service layer execution machine
    const telemetryResult = await userService.commitIdentityPayloads(
      sessionCookie,
      documentType,
      frontImage,
      backImage
    );

    return NextResponse.json({
      status: "SUCCESS",
      message: "Biometric core asset committed directly to system database.",
      email: telemetryResult.email
    }, { status: 200 });

  } catch (error: any) {
    console.error(":: IDENTITY INGESTION EXCEPTION ->", error);

    // Route structural mapping errors to appropriate HTTP status bounds
    if (error.message === "ERR_SYS_MUTATION_MISSED") {
      return NextResponse.json(
        { message: "CORE_MUTATION_FAILED: No corresponding operator profile record found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "CRITICAL_INTERNAL_LEDGER_FAULT: Transaction rolled back." },
      { status: 500 }
    );
  }
}