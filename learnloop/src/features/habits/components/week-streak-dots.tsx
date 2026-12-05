import { CheckIcon } from "lucide-react";

import { parseDateKey } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { DailyActivity } from "../types";

type WeekStreakDotsProps = {
  days: DailyActivity[];
  dailyGoal: number;
};

function getDayLabel(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("en-US", { weekday: "narrow" });
}

export function WeekStreakDots({ days, dailyGoal }: WeekStreakDotsProps) {
  return (
    <ol className="grid grid-cols-7 gap-1.5">
      {days.map((day) => {
        const goalMet = day.lessonsDone >= dailyGoal;
        const started = day.lessonsDone > 0;

        return (
          <li key={day.date} className="flex flex-col items-center gap-1.5">
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-full border-2 border-dashed border-input",
                started && "border-solid border-primary/40 bg-primary/10",
                goalMet && "border-primary bg-primary text-primary-foreground",
              )}
              title={`${day.lessonsDone} lessons`}
            >
              {goalMet && <CheckIcon className="size-4" strokeWidth={3} />}
            </span>
            <span className="text-xs text-muted-foreground">{getDayLabel(day.date)}</span>
          </li>
        );
      })}
    </ol>
  );
}
