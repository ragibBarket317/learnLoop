import { NextResponse } from "next/server";
import { z } from "zod";

import { REFRESH_COOKIE, setAccessCookie } from "@/server/auth/cookies";
import { publicRoute, readJson } from "@/server/http/api-handler";
import { isMobileClient } from "@/server/http/auth-response";
import { refreshAccessToken } from "@/server/services/auth.service";

const bodySchema = z.object({ refreshToken: z.string().optional() });

export const POST = publicRoute(async (request) => {
  const body = bodySchema.parse(await readJson(request));
  const refreshToken = body.refreshToken ?? request.cookies.get(REFRESH_COOKIE)?.value;
  const accessToken = await refreshAccessToken(refreshToken);

  if (isMobileClient(request)) {
    return NextResponse.json({ accessToken });
  }

  const response = NextResponse.json({ ok: true });
  setAccessCookie(response, accessToken);
  return response;
});
