import { NextResponse } from "next/server";

import { importCourseSchema } from "@/features/courses/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { importCourse, listCourses } from "@/server/services/course.service";

export const GET = authRoute(async (_request, { user }) => {
  const courses = await listCourses(user);
  return NextResponse.json({ courses });
});

/** Creates a course with all its modules and lessons in one request. */
export const POST = authRoute(async (request, { user }) => {
  const input = importCourseSchema.parse(await readJson(request));
  const course = await importCourse(user, input);

  return NextResponse.json({ course }, { status: 201 });
});
