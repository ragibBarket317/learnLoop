import { BookCheckIcon, CalendarCheckIcon, FlameIcon, StarIcon } from "lucide-react";

import { StatTile } from "@/components/shared/stat-tile";
import { getLevelInfo } from "@/features/habits/lib/level";
import type { DailyActivity } from "@/features/habits/types";

type StatsSummaryProps = {
  activity: DailyActivity[];
  longestStreak: number;
  xp: number;
};

export function StatsSummary({ activity, longestStreak, xp }: StatsSummaryProps) {
  const lessons = activity.reduce((sum, day) => sum + day.lessonsDone, 0);
  const activeDays = activity.filter((day) => day.lessonsDone > 0).length;

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatTile icon={BookCheckIcon} label="Lessons done" value={lessons} hint="Last 6 months" />
      <StatTile icon={CalendarCheckIcon} label="Learning days" value={activeDays} hint="Days with at least one lesson" />
      <StatTile icon={FlameIcon} label="Longest streak" value={`${longestStreak} days`} />
      <StatTile icon={StarIcon} label="Level" value={getLevelInfo(xp).level} hint={`${xp} XP`} />
    </div>
  );
}
