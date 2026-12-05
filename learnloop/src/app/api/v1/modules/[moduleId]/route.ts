import { NextResponse } from "next/server";

import { updateModuleSchema } from "@/features/courses/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { deleteModule, updateModule } from "@/server/services/module.service";

type Context = RouteContext<"/api/v1/modules/[moduleId]">;

export const PATCH = authRoute<Context>(async (request, { params, user }) => {
  const { moduleId } = await params;
  const input = updateModuleSchema.parse(await readJson(request));
  await updateModule(user, moduleId, input);

  return NextResponse.json({ ok: true });
});

export const DELETE = authRoute<Context>(async (_request, { params, user }) => {
  const { moduleId } = await params;
  await deleteModule(user, moduleId);

  return NextResponse.json({ ok: true });
});
