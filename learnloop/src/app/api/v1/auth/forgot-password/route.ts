import { NextResponse } from "next/server";

import { forgotPasswordSchema } from "@/features/auth/schemas";
import { publicRoute, readJson } from "@/server/http/api-handler";
import { requestPasswordReset } from "@/server/services/auth.service";

export const POST = publicRoute(async (request) => {
  const { email } = forgotPasswordSchema.parse(await readJson(request));
  await requestPasswordReset(email);

  return NextResponse.json({ ok: true });
});
