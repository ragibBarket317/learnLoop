import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { listNotifications } from "@/server/services/notification.service";

export const GET = authRoute(async (_request, { user }) => {
  const notifications = await listNotifications(user);

  return NextResponse.json({ notifications });
});
