import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { autoScheduleCourse } from "@/server/services/course.service";

type Context = RouteContext<"/api/v1/courses/[courseId]/auto-schedule">;

export const POST = authRoute<Context>(async (_request, { params, user }) => {
  const { courseId } = await params;
  const course = await autoScheduleCourse(user, courseId);

  return NextResponse.json({ course });
});
