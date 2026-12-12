import { NextResponse } from "next/server";

import { addLessonFileSchema } from "@/features/courses/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { toLessonDto } from "@/server/mappers/course.mapper";
import { addLessonFile } from "@/server/services/lesson-file.service";

type Context = RouteContext<"/api/v1/lessons/[lessonId]/files">;

/** Keeps a PDF or image, already uploaded to Cloudinary, with the lesson for revision. */
export const POST = authRoute<Context>(async (request, { params, user }) => {
  const { lessonId } = await params;
  const input = addLessonFileSchema.parse(await readJson(request));
  const lesson = await addLessonFile(user, lessonId, input);

  return NextResponse.json({ lesson: toLessonDto(lesson) }, { status: 201 });
});
