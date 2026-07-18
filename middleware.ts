import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_NODES = ["/dashboard", "/verification", "/booking", "/tracking"];
const AUTH_NODES = ["/auth"];

export function middleware(request: NextRequest) {
  const { nextUrl, cookies, headers } = request;
  
  // Robust check: ensure the token exists and isn't an empty string
  const sessionToken = cookies.get("mh_session_token")?.value;
  const hasSessionToken = Boolean(sessionToken);
  
  const isProtectedRoute = PROTECTED_NODES.some((route) => nextUrl.pathname.startsWith(route));
  const isAuthRoute = AUTH_NODES.some((route) => nextUrl.pathname.startsWith(route));

  const host = headers.get("host") || "localhost:3000";
  const protocol = headers.get("x-forwarded-proto") || "http";
  const origin = `${protocol}://${host}`;

  // 1. Guard protected endpoints
  if (isProtectedRoute && !hasSessionToken) {
    const authUrl = new URL("/auth", origin);
    // Keep trace of where they were trying to go
    authUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return NextResponse.redirect(authUrl);
  }

  // 2. Prevent authenticated users from accessing login page
  if (isAuthRoute && hasSessionToken) {
    return NextResponse.redirect(new URL("/dashboard", origin));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/verification/:path*",
    "/booking/:path*",
    "/auth/:path*",
    "/tracking/:path*",
  ],
};