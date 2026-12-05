import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { uncompleteLesson } from "@/server/services/progress.service";

type Context = RouteContext<"/api/v1/lessons/[lessonId]/uncomplete">;

export const POST = authRoute<Context>(async (_request, { params, user }) => {
  const { lessonId } = await params;
  await uncompleteLesson(user, lessonId);

  return NextResponse.json({ ok: true });
});
