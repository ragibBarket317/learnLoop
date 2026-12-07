import type { Metadata } from "next";
import Link from "next/link";
import { BookPlusIcon } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { NextBadgeHint } from "@/features/awards/components/next-badge-hint";
import { getNextBadge } from "@/features/awards/queries";
import { getReadingBooks } from "@/features/books/queries";
import { getActiveCourses } from "@/features/courses/queries";
import { getNextLesson } from "@/features/courses/lib/progress";
import { ActiveCourses } from "@/features/dashboard/components/active-courses";
import { ComebackBanner } from "@/features/dashboard/components/comeback-banner";
import { DashboardGreeting } from "@/features/dashboard/components/dashboard-greeting";
import { ModuleChallengeCard } from "@/features/dashboard/components/module-challenge-card";
import { ReadingBooks } from "@/features/dashboard/components/reading-books";
import { TodaySection } from "@/features/dashboard/components/today-section";
import { UpcomingDeadlines } from "@/features/dashboard/components/upcoming-deadlines";
import { WeeklyChallengeCard } from "@/features/dashboard/components/weekly-challenge-card";
import { getComebackState } from "@/features/dashboard/lib/get-comeback-state";
import { getFocusLessons } from "@/features/dashboard/lib/get-focus-lessons";
import { getModuleChallenge } from "@/features/dashboard/lib/get-module-challenge";
import { getWeeklyChallenge } from "@/features/dashboard/lib/get-weekly-challenge";
import { LevelCard } from "@/features/habits/components/level-card";
import { StreakCard } from "@/features/habits/components/streak-card";
import { getActivity } from "@/features/habits/queries";
import { getCurrentUser } from "@/features/user/queries";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const [user, courses, readingBooks, lastFourteenDays, nextBadge] = await Promise.all([
    getCurrentUser(),
    getActiveCourses(),
    getReadingBooks(),
    getActivity(14),
    getNextBadge(),
  ]);

  const lastSevenDays = lastFourteenDays.slice(-7);
  const today = lastFourteenDays[lastFourteenDays.length - 1];
  const focusCourse = courses.find((course) => getNextLesson(course)) ?? courses[0];
  const moduleChallenge = focusCourse ? getModuleChallenge(focusCourse) : null;

  const hasLearnedBefore = user.streak.longest > 0 || lastFourteenDays.some((day) => day.lessonsDone > 0);
  const comebackState = getComebackState(lastFourteenDays, hasLearnedBefore);

  return (
    <>
      <DashboardGreeting name={user.name} motivation={user.motivation} />
      <ComebackBanner
        state={comebackState}
        streak={user.streak.current}
        href={focusCourse ? `/courses/${focusCourse.id}` : "/courses"}
      />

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
            title="প্রথম কোর্সটা যোগ করো 🚀"
            description="কোর্সের আউটলাইন পেস্ট করো, LearnLoop সেটাকে মডিউল আর লেসনে ভাগ করে দেবে। তারপর প্রতিদিন একটা করে টিক দাও।"
            action={
              <Button asChild>
                <Link href="/courses/new">Add course</Link>
              </Button>
            }
          />
        )}
        {moduleChallenge && <ModuleChallengeCard className="lg:col-span-2" challenge={moduleChallenge} />}
        <WeeklyChallengeCard challenge={getWeeklyChallenge(lastFourteenDays)} />
        <StreakCard
          current={user.streak.current}
          longest={user.streak.longest}
          freezesLeft={user.streak.freezesLeft}
          lastSevenDays={lastSevenDays}
          dailyGoal={user.dailyGoal}
        />
        <LevelCard xp={user.xp} footer={<NextBadgeHint badge={nextBadge} />} />
        <UpcomingDeadlines courses={courses} />
        <ActiveCourses courses={courses} />
        <ReadingBooks books={readingBooks} pagesReadToday={today.pagesRead} />
      </div>
    </>
  );
}
