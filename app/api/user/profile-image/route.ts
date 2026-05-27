import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function PUT(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    if (!sessionCookie || !sessionCookie.startsWith("mh_jwt_envelope_")) {
      return NextResponse.json({ error: "Access denied: Missing valid credentials." }, { status: 401 });
    }

    // Decode session identity
    const base64Email = sessionCookie.replace("mh_jwt_envelope_", "");
    const email = Buffer.from(base64Email, "base64").toString("utf-8");

    const body = await request.json();
    const { image } = body;

    if (!image) {
      return NextResponse.json({ error: "No image payload detected." }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    
    // Direct mutation update inside the user document context
    const result = await db.collection("users").updateOne(
      { email: email },
      { $set: { image: image, updatedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Identity core targets missed." }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Profile image payload successfully committed." });
  } catch (error) {
    return NextResponse.json({ error: "Internal profile mutation exception caught." }, { status: 500 });
  }
}