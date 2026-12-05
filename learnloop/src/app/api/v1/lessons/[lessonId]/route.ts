import { NextResponse } from "next/server";

import { updateLessonSchema } from "@/features/courses/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { toLessonDto } from "@/server/mappers/course.mapper";
import { deleteLesson, updateLesson } from "@/server/services/lesson.service";

type Context = RouteContext<"/api/v1/lessons/[lessonId]">;

export const PATCH = authRoute<Context>(async (request, { params, user }) => {
  const { lessonId } = await params;
  const input = updateLessonSchema.parse(await readJson(request));
  const lesson = await updateLesson(user, lessonId, input);

  return NextResponse.json({ lesson: toLessonDto(lesson) });
});

export const DELETE = authRoute<Context>(async (_request, { params, user }) => {
  const { lessonId } = await params;
  await deleteLesson(user, lessonId);

  return NextResponse.json({ ok: true });
});
