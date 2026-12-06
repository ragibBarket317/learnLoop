import { NextResponse } from "next/server";

import { updateMilestoneSchema } from "@/features/plans/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { deleteMilestone, updateMilestone } from "@/server/services/plan.service";

type Context = RouteContext<"/api/v1/plan-milestones/[milestoneId]">;

export const PATCH = authRoute<Context>(async (request, { params, user }) => {
  const { milestoneId } = await params;
  const input = updateMilestoneSchema.parse(await readJson(request));
  await updateMilestone(user, milestoneId, input);

  return NextResponse.json({ ok: true });
});

export const DELETE = authRoute<Context>(async (_request, { params, user }) => {
  const { milestoneId } = await params;
  await deleteMilestone(user, milestoneId);

  return NextResponse.json({ ok: true });
});
