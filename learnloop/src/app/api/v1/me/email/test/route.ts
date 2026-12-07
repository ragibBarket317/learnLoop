import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { sendTestEmail } from "@/server/services/email-settings.service";

export const POST = authRoute(async (_request, { user }) => {
  await sendTestEmail(user);
  return NextResponse.json({ ok: true });
});
