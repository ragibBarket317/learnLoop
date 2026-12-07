import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { getActivity } from "@/features/habits/queries";
import { ActivityHeatmap } from "@/features/stats/components/activity-heatmap";
import { StatsSummary } from "@/features/stats/components/stats-summary";
import { TotalLessonsChart } from "@/features/stats/components/total-lessons-chart";
import { WeeklyLessonsChart } from "@/features/stats/components/weekly-lessons-chart";
import { buildWeeklyTotals } from "@/features/stats/lib/build-weekly-totals";
import { getCurrentUser } from "@/features/user/queries";

export const metadata: Metadata = {
  title: "হিসাব",
};

const WEEKS_IN_CHART = 8;

export default async function StatsPage() {
  const [user, activity] = await Promise.all([getCurrentUser(), getActivity(182)]);
  const weeklyTotals = buildWeeklyTotals(activity, WEEKS_IN_CHART);

  return (
    <>
      <PageHeader title="শেখার হিসাব-নিকাশ 📊" description="দিনে দিনে তোমার শেখা কতটা জমল, এক নজরে।" />
      <div className="flex flex-col gap-4">
        <StatsSummary activity={activity} longestStreak={user.streak.longest} xp={user.xp} />
        <ActivityHeatmap activity={activity} />
        <div className="grid gap-4 lg:grid-cols-2">
          <WeeklyLessonsChart data={weeklyTotals} />
          <TotalLessonsChart data={weeklyTotals} />
        </div>
      </div>
    </>
  );
}
