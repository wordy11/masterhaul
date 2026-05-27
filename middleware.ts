import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_NODES = ["/dashboard", "/verification", "/booking", "/tracking"];
const AUTH_NODES = ["/auth"];

export function middleware(request: NextRequest) {
  const { nextUrl, cookies } = request;
  const hasSessionToken = cookies.has("mh_session_token");
  
  const isProtectedRoute = PROTECTED_NODES.some((route) => nextUrl.pathname.startsWith(route));
  const isAuthRoute = AUTH_NODES.some((route) => nextUrl.pathname.startsWith(route));

  if (isProtectedRoute && !hasSessionToken) {
    const authUrl = new URL("/auth", request.url);
    authUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return NextResponse.redirect(authUrl);
  }

  if (isAuthRoute && hasSessionToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/verification/:path*", "/booking/:path*", "/auth/:path*", "/tracking/:path*"],
};