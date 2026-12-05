import { NextResponse } from "next/server";

import { resetPasswordSchema } from "@/features/auth/schemas";
import { publicRoute, readJson } from "@/server/http/api-handler";
import { resetPassword } from "@/server/services/auth.service";

export const POST = publicRoute(async (request) => {
  const { token, password } = resetPasswordSchema.parse(await readJson(request));
  await resetPassword(token, password);

  return NextResponse.json({ ok: true });
});
