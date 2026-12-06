import { NextResponse } from "next/server";

import { updateTaskSchema } from "@/features/plans/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { toPlanTaskDto } from "@/server/mappers/plan.mapper";
import { deleteTask, updateTask } from "@/server/services/plan.service";

type Context = RouteContext<"/api/v1/plan-tasks/[taskId]">;

export const PATCH = authRoute<Context>(async (request, { params, user }) => {
  const { taskId } = await params;
  const input = updateTaskSchema.parse(await readJson(request));
  const task = await updateTask(user, taskId, input);

  return NextResponse.json({ task: toPlanTaskDto(task) });
});

export const DELETE = authRoute<Context>(async (_request, { params, user }) => {
  const { taskId } = await params;
  await deleteTask(user, taskId);

  return NextResponse.json({ ok: true });
});
