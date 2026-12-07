import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { DailyActivity } from "@/features/habits/types";
import { buildHeatmapWeeks } from "../lib/build-heatmap";

const levelClasses = [
  "bg-[var(--heat-0)]",
  "bg-[var(--heat-1)]",
  "bg-[var(--heat-2)]",
  "bg-[var(--heat-3)]",
  "bg-[var(--heat-4)]",
];

type ActivityHeatmapProps = {
  activity: DailyActivity[];
};

export function ActivityHeatmap({ activity }: ActivityHeatmapProps) {
  const weeks = buildHeatmapWeeks(activity);

  return (
    <section aria-labelledby="heatmap-title" className="rounded-xl border bg-card p-4 sm:p-6">
      <h2 id="heatmap-title" className="mb-4 text-lg font-semibold">
        শেখার দিনগুলো 📅
      </h2>
      <div className="overflow-x-auto pb-2">
        <div className="flex w-fit gap-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) =>
                day ? (
                  <span
                    key={day.date}
                    className={cn("size-3.5 rounded-[3px]", levelClasses[day.level])}
                    title={`${formatDate(day.date)}: ${day.lessonsDone}টা লেসন`}
                  />
                ) : (
                  <span key={`empty-${dayIndex}`} className="size-3.5" />
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
        কম
        {levelClasses.map((className) => (
          <span key={className} className={cn("size-3 rounded-[3px]", className)} />
        ))}
        বেশি
      </div>
    </section>
  );
}
