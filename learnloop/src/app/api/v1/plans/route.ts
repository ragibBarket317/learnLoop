import { NextResponse } from "next/server";

import { createPlanSchema } from "@/features/plans/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { createPlan, listPlans } from "@/server/services/plan.service";

export const GET = authRoute(async (_request, { user }) => {
  const plans = await listPlans(user);
  return NextResponse.json({ plans });
});

/** Creates a plan with all its milestones and tasks in one request. */
export const POST = authRoute(async (request, { user }) => {
  const input = createPlanSchema.parse(await readJson(request));
  const plan = await createPlan(user, input);

  return NextResponse.json({ plan }, { status: 201 });
});
