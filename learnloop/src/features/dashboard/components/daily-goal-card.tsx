import { ProgressRing } from "@/components/shared/progress-ring";
import { getPercent } from "@/features/courses/lib/progress";

type DailyGoalCardProps = {
  done: number;
  goal: number;
};

function getGoalMessage(done: number, goal: number) {
  if (done >= goal) return "টার্গেট ফিনিশ! এখন যা করবে সব বোনাস 😎";
  if (done === 0) return `আজ ${goal}টা লেসনের টার্গেট। চলো শুরু করি!`;

  const left = goal - done;
  return `আর মাত্র ${left}টা! প্রায় পৌঁছে গেছ 💪`;
}

export function DailyGoalCard({ done, goal }: DailyGoalCardProps) {
  return (
    <section
      aria-label="আজকের টার্গেট"
      className="flex flex-col items-center gap-4 rounded-xl border bg-card p-4 sm:p-6 text-center"
    >
      <p className="self-start text-sm font-medium text-muted-foreground">আজকের টার্গেট 🎯</p>
      <ProgressRing percent={getPercent(done, goal)} size={136} className="my-auto">
        <span className="font-display text-3xl font-bold">
          {done}/{goal}
        </span>
        <span className="text-xs text-muted-foreground">লেসন</span>
      </ProgressRing>
      <p className="text-sm text-muted-foreground">{getGoalMessage(done, goal)}</p>
    </section>
  );
}
