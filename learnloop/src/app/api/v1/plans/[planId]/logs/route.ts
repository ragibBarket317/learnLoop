import { NextResponse } from "next/server";

import { createLogSchema } from "@/features/plans/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { toPlanLogDto } from "@/server/mappers/plan.mapper";
import { addLog } from "@/server/services/plan.service";

type Context = RouteContext<"/api/v1/plans/[planId]/logs">;

export const POST = authRoute<Context>(async (request, { params, user }) => {
  const { planId } = await params;
  const input = createLogSchema.parse(await readJson(request));
  const log = await addLog(user, planId, input);

  return NextResponse.json({ log: toPlanLogDto(log) }, { status: 201 });
});
