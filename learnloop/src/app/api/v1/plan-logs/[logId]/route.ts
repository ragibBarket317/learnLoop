import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { deleteLog } from "@/server/services/plan.service";

type Context = RouteContext<"/api/v1/plan-logs/[logId]">;

export const DELETE = authRoute<Context>(async (_request, { params, user }) => {
  const { logId } = await params;
  await deleteLog(user, logId);

  return NextResponse.json({ ok: true });
});
