import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { toLessonDto } from "@/server/mappers/course.mapper";
import { deleteLessonFile } from "@/server/services/lesson-file.service";

type Context = RouteContext<"/api/v1/lessons/[lessonId]/files/[fileId]">;

/** Deletes the file from the lesson and from Cloudinary. */
export const DELETE = authRoute<Context>(async (_request, { params, user }) => {
  const { lessonId, fileId } = await params;
  const lesson = await deleteLessonFile(user, lessonId, fileId);

  return NextResponse.json({ lesson: toLessonDto(lesson) });
});
