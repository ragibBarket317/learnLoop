import { ProgressRing } from "@/components/shared/progress-ring";
import { getPercent } from "@/features/courses/lib/progress";

type DailyGoalCardProps = {
  done: number;
  goal: number;
};

function getGoalMessage(done: number, goal: number) {
  if (done >= goal) return "Goal reached. Anything more is a bonus.";

  const left = goal - done;
  return `${left} more ${left === 1 ? "lesson" : "lessons"} to reach today's goal.`;
}

export function DailyGoalCard({ done, goal }: DailyGoalCardProps) {
  return (
    <section
      aria-label="Daily goal"
      className="flex flex-col items-center gap-4 rounded-xl border bg-card p-6 text-center"
    >
      <p className="self-start text-sm font-medium text-muted-foreground">Daily goal</p>
      <ProgressRing percent={getPercent(done, goal)} size={136} className="my-auto">
        <span className="font-display text-3xl font-bold">
          {done}/{goal}
        </span>
        <span className="text-xs text-muted-foreground">lessons</span>
      </ProgressRing>
      <p className="text-sm text-muted-foreground">{getGoalMessage(done, goal)}</p>
    </section>
  );
}
