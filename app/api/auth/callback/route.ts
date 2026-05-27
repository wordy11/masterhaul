import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { UserRepository } from "@/lib/auth/user.repository";
import { TokenRepository } from "@/lib/auth/token.repository";
import { AuthService } from "@/lib/auth/auth.service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  if (!token || !email) {
    return NextResponse.redirect(new URL("/auth?error=INVALID_PAYLOAD", request.url));
  }

  try {
    const { db } = await connectToDatabase();
    
    // Inject context boundaries into service layers
    const userRepo = new UserRepository(db);
    const tokenRepo = new TokenRepository(db);
    const authService = new AuthService(userRepo, tokenRepo);

    // Process token invalidation and automatic account lifecycle entry within the service layer
    const user = await authService.processCallbackHandshake(token, email);

    // Construct authorization payload envelope
    const response = NextResponse.redirect(new URL("/dashboard", request.url));
    response.cookies.set("mh_session_token", `mh_jwt_envelope_${Buffer.from(user.email).toString("base64")}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24, // 24-Hour Session Horizon
    });

    return response;
  } catch (error: any) {
    if (error.message === "TOKEN_EXPIRED_OR_INVALID") {
      return NextResponse.redirect(new URL("/auth?error=TOKEN_EXPIRED", request.url));
    }
    return NextResponse.redirect(new URL("/auth?error=DATABASE_FAULT", request.url));
  }
}