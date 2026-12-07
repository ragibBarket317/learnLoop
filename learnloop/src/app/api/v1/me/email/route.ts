import { NextResponse } from "next/server";

import { resendSettingsSchema } from "@/features/settings/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { removeResendSettings, saveResendSettings } from "@/server/services/email-settings.service";

export const POST = authRoute(async (request, { user }) => {
  const input = resendSettingsSchema.parse(await readJson(request));
  await saveResendSettings(user, input);

  return NextResponse.json({ ok: true });
});

export const DELETE = authRoute(async (_request, { user }) => {
  await removeResendSettings(user);
  return NextResponse.json({ ok: true });
});
