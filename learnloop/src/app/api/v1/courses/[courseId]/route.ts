import { NextResponse } from "next/server";

import { updateCourseSchema } from "@/features/courses/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { deleteCourse, getCourse, updateCourse } from "@/server/services/course.service";

type Context = RouteContext<"/api/v1/courses/[courseId]">;

export const GET = authRoute<Context>(async (_request, { params, user }) => {
  const { courseId } = await params;
  const course = await getCourse(user, courseId);

  return NextResponse.json({ course });
});

export const PATCH = authRoute<Context>(async (request, { params, user }) => {
  const { courseId } = await params;
  const input = updateCourseSchema.parse(await readJson(request));
  const course = await updateCourse(user, courseId, input);

  return NextResponse.json({ course });
});

export const DELETE = authRoute<Context>(async (_request, { params, user }) => {
  const { courseId } = await params;
  await deleteCourse(user, courseId);

  return NextResponse.json({ ok: true });
});
