import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { toUserDto } from "@/server/mappers/user.mapper";
import { listCourses } from "@/server/services/course.service";
import { getActivity } from "@/server/services/habit.service";

/** Everything the dashboard needs in one request (useful for the mobile app). */
export const GET = authRoute(async (_request, { user }) => {
  const [activeCourses, lastSevenDays] = await Promise.all([
    listCourses(user, "active"),
    getActivity(user, 7),
  ]);

  return NextResponse.json({
    user: toUserDto(user),
    today: lastSevenDays[lastSevenDays.length - 1],
    lastSevenDays,
    activeCourses,
  });
});
