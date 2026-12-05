import { SnowflakeIcon } from "lucide-react";

import type { DailyActivity } from "../types";
import { WeekStreakDots } from "./week-streak-dots";

type StreakCardProps = {
  current: number;
  longest: number;
  freezesLeft: number;
  lastSevenDays: DailyActivity[];
  dailyGoal: number;
};

export function StreakCard({
  current,
  longest,
  freezesLeft,
  lastSevenDays,
  dailyGoal,
}: StreakCardProps) {
  return (
    <section aria-label="Streak" className="flex flex-col gap-5 rounded-xl border bg-card p-6">
      <p className="text-sm font-medium text-muted-foreground">Streak</p>
      <div className="flex items-baseline gap-2">
        <span className="highlighter font-display text-5xl font-extrabold">{current}</span>
        <span className="text-muted-foreground">days in a row</span>
      </div>
      <WeekStreakDots days={lastSevenDays} dailyGoal={dailyGoal} />
      <div className="mt-auto flex items-center justify-between text-sm text-muted-foreground">
        <span>Best: {longest} days</span>
        <span className="flex items-center gap-1">
          <SnowflakeIcon className="size-4 text-primary" />
          {freezesLeft} freeze left
        </span>
      </div>
    </section>
  );
}
