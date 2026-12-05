import { NextResponse } from "next/server";

import { clearAuthCookies } from "@/server/auth/cookies";

export function POST() {
  const response = NextResponse.json({ ok: true });
  clearAuthCookies(response);
  return response;
}
