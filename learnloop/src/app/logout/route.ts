import { NextResponse, type NextRequest } from "next/server";

import { clearAuthCookies } from "@/server/auth/cookies";

// Used when a session is no longer valid (for example after "log out everywhere").
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  clearAuthCookies(response);
  return response;
}
