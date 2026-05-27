import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { UserService } from "@/lib/auth/user.service";

export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const userService = new UserService(db);

    const sessionCookie = request.cookies.get("mh_session_token")?.value;
    const user = await userService.resolveIdentityFromEnvelope(sessionCookie);
    return NextResponse.json({
      user: {
        email: user.email,
        status: user.status,
        role: user.role,
        image: user.image || null,
        identityVerification: {
          frontImageUrl: user.identityVerification?.frontImageUrl,
          backImageUrl: user.identityVerification?.backImageUrl,
          stagedAt: user.identityVerification?.stagedAt
        },
        documentType: user.documentType
      },
    });
  } catch (error: any) {
    if (error.message === "ERR_AUTH_INVALID_SESSION") {
      return NextResponse.json({ error: "Session invalid or missing." }, { status: 401 });
    }
    if (error.message === "ERR_AUTH_IDENTITY_ABSENT") {
      return NextResponse.json({ error: "Identity core absent from ledger." }, { status: 404 });
    }
    return NextResponse.json({ error: "Internal session interrogation failure." }, { status: 500 });
  }
}