import { NextResponse } from "next/server";

import { milestoneInputSchema } from "@/features/plans/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { addMilestone, getPlan } from "@/server/services/plan.service";

type Context = RouteContext<"/api/v1/plans/[planId]/milestones">;

/** Adds a milestone (with optional tasks) to the end of the plan and returns the whole plan. */
export const POST = authRoute<Context>(async (request, { params, user }) => {
  const { planId } = await params;
  const input = milestoneInputSchema.parse(await readJson(request));
  await addMilestone(user, planId, input);
  const plan = await getPlan(user, planId);

  return NextResponse.json({ plan }, { status: 201 });
});
