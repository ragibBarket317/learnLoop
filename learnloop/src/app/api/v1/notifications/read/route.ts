import { NextResponse } from "next/server";
import { z } from "zod";

import { authRoute, readJson } from "@/server/http/api-handler";
import { markNotificationsRead } from "@/server/services/notification.service";

const bodySchema = z.object({
  ids: z.array(z.string()).optional(),
});

/** Send `{ ids: [...] }` to mark some as read, or an empty body to mark all as read. */
export const POST = authRoute(async (request, { user }) => {
  const { ids } = bodySchema.parse(await readJson(request));
  await markNotificationsRead(user, ids);

  return NextResponse.json({ ok: true });
});
