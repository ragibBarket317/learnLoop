import { NextResponse } from "next/server";

import { createLessonSchema } from "@/features/courses/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { toLessonDto } from "@/server/mappers/course.mapper";
import { addLesson } from "@/server/services/lesson.service";

type Context = RouteContext<"/api/v1/modules/[moduleId]/lessons">;

export const POST = authRoute<Context>(async (request, { params, user }) => {
  const { moduleId } = await params;
  const { title } = createLessonSchema.parse(await readJson(request));
  const lesson = await addLesson(user, moduleId, title);

  return NextResponse.json({ lesson: toLessonDto(lesson) }, { status: 201 });
});
