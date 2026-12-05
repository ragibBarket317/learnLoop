import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { completeLesson } from "@/server/services/progress.service";

type Context = RouteContext<"/api/v1/lessons/[lessonId]/complete">;

/** Marks a lesson done and returns XP, streak and any new awards in one response. */
export const POST = authRoute<Context>(async (_request, { params, user }) => {
  const { lessonId } = await params;
  const result = await completeLesson(user, lessonId);

  return NextResponse.json(result);
});
