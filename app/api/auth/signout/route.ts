import { NextResponse, type NextRequest } from "next/server";

// 1. Accept the incoming request object
export async function POST(request: NextRequest) {
  
  // 2. Pass request.url as the base URL argument
  const response = NextResponse.redirect(new URL("/auth", request.url));
  
  // Wipe session cookie array from target node browser by overwriting expiration parameters
  response.cookies.set("mh_session_token", "", {
    path: "/",
    expires: new Date(0), // Instantly expires the cookie
  });

  return response;
}
