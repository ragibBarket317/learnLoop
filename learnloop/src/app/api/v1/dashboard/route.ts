import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { toUserDto } from "@/server/mappers/user.mapper";
import { getNextBadge } from "@/server/services/award.service";
import { listBooks } from "@/server/services/book.service";
import { listCourses } from "@/server/services/course.service";
import { getActivity } from "@/server/services/habit.service";

/** Everything the dashboard needs in one request (useful for the mobile app). */
export const GET = authRoute(async (_request, { user }) => {
  const [activeCourses, readingBooks, lastFourteenDays, nextBadge] = await Promise.all([
    listCourses(user, "active"),
    listBooks(user, "reading"),
    getActivity(user, 14),
    getNextBadge(user),
  ]);

  return NextResponse.json({
    user: toUserDto(user),
    today: lastFourteenDays[lastFourteenDays.length - 1],
    lastSevenDays: lastFourteenDays.slice(-7),
    lastFourteenDays,
    activeCourses,
    readingBooks,
    nextBadge,
  });
});
