import type { Metadata } from "next";
import Link from "next/link";
import { BookPlusIcon } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { getActiveCourses } from "@/features/courses/queries";
import { getNextLesson } from "@/features/courses/lib/progress";
import { ActiveCourses } from "@/features/dashboard/components/active-courses";
import { DashboardGreeting } from "@/features/dashboard/components/dashboard-greeting";
import { TodaySection } from "@/features/dashboard/components/today-section";
import { UpcomingDeadlines } from "@/features/dashboard/components/upcoming-deadlines";
import { getFocusLessons } from "@/features/dashboard/lib/get-focus-lessons";
import { LevelCard } from "@/features/habits/components/level-card";
import { StreakCard } from "@/features/habits/components/streak-card";
import { getActivity, getTodayActivity } from "@/features/habits/queries";
import { getCurrentUser } from "@/features/user/queries";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const [user, courses, today, lastSevenDays] = await Promise.all([
    getCurrentUser(),
    getActiveCourses(),
    getTodayActivity(),
    getActivity(7),
  ]);

  const focusCourse = courses.find((course) => getNextLesson(course)) ?? courses[0];

  return (
    <>
      <DashboardGreeting name={user.name} />

      <div className="grid gap-4 lg:grid-cols-3">
        {focusCourse ? (
          <TodaySection
            courseId={focusCourse.id}
            courseTitle={focusCourse.title}
            lessons={getFocusLessons(focusCourse, 10)}
            lessonsDoneToday={today.lessonsDone}
            dailyGoal={user.dailyGoal}
          />
        ) : (
          <EmptyState
            className="lg:col-span-3"
            icon={BookPlusIcon}
            title="Add your first course"
            description="Paste a course outline and LearnLoop splits it into modules and lessons. Then tick one off every day."
            action={
              <Button asChild>
                <Link href="/courses/new">Add a course</Link>
              </Button>
            }
          />
        )}
        <StreakCard
          current={user.streak.current}
          longest={user.streak.longest}
          freezesLeft={user.streak.freezesLeft}
          lastSevenDays={lastSevenDays}
          dailyGoal={user.dailyGoal}
        />
        <LevelCard xp={user.xp} />
        <UpcomingDeadlines courses={courses} />
        <ActiveCourses courses={courses} />
      </div>
    </>
  );
}
