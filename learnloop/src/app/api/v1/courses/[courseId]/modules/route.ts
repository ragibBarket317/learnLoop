import { NextResponse } from "next/server";

import { createModuleSchema } from "@/features/courses/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { addModule } from "@/server/services/module.service";

type Context = RouteContext<"/api/v1/courses/[courseId]/modules">;

export const POST = authRoute<Context>(async (request, { params, user }) => {
  const { courseId } = await params;
  const input = createModuleSchema.parse(await readJson(request));
  const courseModule = await addModule(user, courseId, input);

  return NextResponse.json({ moduleId: courseModule.id }, { status: 201 });
});
