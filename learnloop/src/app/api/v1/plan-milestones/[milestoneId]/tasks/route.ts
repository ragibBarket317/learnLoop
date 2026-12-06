import { NextResponse } from "next/server";

import { createTasksSchema } from "@/features/plans/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { toPlanTaskDto } from "@/server/mappers/plan.mapper";
import { addTasks } from "@/server/services/plan.service";

type Context = RouteContext<"/api/v1/plan-milestones/[milestoneId]/tasks">;

export const POST = authRoute<Context>(async (request, { params, user }) => {
  const { milestoneId } = await params;
  const input = createTasksSchema.parse(await readJson(request));
  const tasks = await addTasks(user, milestoneId, input.tasks);

  return NextResponse.json({ tasks: tasks.map(toPlanTaskDto) }, { status: 201 });
});
