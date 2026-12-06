import { NextResponse } from "next/server";

import { updatePlanSchema } from "@/features/plans/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { deletePlan, getPlan, updatePlan } from "@/server/services/plan.service";

type Context = RouteContext<"/api/v1/plans/[planId]">;

export const GET = authRoute<Context>(async (_request, { params, user }) => {
  const { planId } = await params;
  const plan = await getPlan(user, planId);

  return NextResponse.json({ plan });
});

export const PATCH = authRoute<Context>(async (request, { params, user }) => {
  const { planId } = await params;
  const input = updatePlanSchema.parse(await readJson(request));
  const plan = await updatePlan(user, planId, input);

  return NextResponse.json({ plan });
});

export const DELETE = authRoute<Context>(async (_request, { params, user }) => {
  const { planId } = await params;
  await deletePlan(user, planId);

  return NextResponse.json({ ok: true });
});
