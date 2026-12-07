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
      <StatTile icon={BookCheckIcon} label="লেসন শেষ" value={lessons} hint="গত ৬ মাসে" />
      <StatTile icon={CalendarCheckIcon} label="শেখার দিন" value={activeDays} hint="যেদিন অন্তত একটা লেসন হয়েছে" />
      <StatTile icon={FlameIcon} label="সেরা স্ট্রিক" value={`${longestStreak} দিন 🔥`} />
      <StatTile icon={StarIcon} label="লেভেল" value={getLevelInfo(xp).level} hint={`${xp} XP`} />
    </div>
  );
}
