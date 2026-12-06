import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { testCloudinaryConnection } from "@/server/services/cloudinary.service";

export const POST = authRoute(async (_request, { user }) => {
  await testCloudinaryConnection(user);
  return NextResponse.json({ ok: true });
});
