import { NextResponse } from "next/server";

import { clearAuthCookies } from "@/server/auth/cookies";
import { authRoute } from "@/server/http/api-handler";
import { logoutEverywhere } from "@/server/services/auth.service";

export const POST = authRoute(async (_request, { user }) => {
  await logoutEverywhere(user);

  const response = NextResponse.json({ ok: true });
  clearAuthCookies(response);
  return response;
});
