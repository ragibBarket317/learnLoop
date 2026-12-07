import { Progress } from "@/components/ui/progress";
import { getLevelInfo } from "../lib/level";

type LevelCardProps = {
  xp: number;
  /** Extra content under the level bar, such as the next badge. */
  footer?: React.ReactNode;
};

export function LevelCard({ xp, footer }: LevelCardProps) {
  const { level, xpIntoLevel, xpPerLevel, percent } = getLevelInfo(xp);
  const xpToNext = xpPerLevel - xpIntoLevel;

  return (
    <section aria-label="লেভেল" className="flex flex-col gap-5 rounded-xl border bg-card p-4 sm:p-6">
      <p className="text-sm font-medium text-muted-foreground">লেভেল ⚡</p>
      <div className="flex items-end justify-between gap-3">
        <span className="font-display text-5xl font-extrabold">{level}</span>
        <span className="pb-1 text-sm text-muted-foreground">মোট {xp} XP</span>
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <Progress value={percent} className="h-3" indicatorClassName="bg-highlight" />
        <p className="text-sm text-muted-foreground">
          আর {xpToNext} XP হলেই লেভেল {level + 1}!
        </p>
      </div>
      {footer}
    </section>
  );
}
