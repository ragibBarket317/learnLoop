import { Progress } from "@/components/ui/progress";
import { getLevelInfo } from "../lib/level";

type LevelCardProps = {
  xp: number;
};

export function LevelCard({ xp }: LevelCardProps) {
  const { level, xpIntoLevel, xpPerLevel, percent } = getLevelInfo(xp);
  const xpToNext = xpPerLevel - xpIntoLevel;

  return (
    <section aria-label="Level" className="flex flex-col gap-5 rounded-xl border bg-card p-6">
      <p className="text-sm font-medium text-muted-foreground">Level</p>
      <div className="flex items-end justify-between gap-3">
        <span className="font-display text-5xl font-extrabold">{level}</span>
        <span className="pb-1 text-sm text-muted-foreground">{xp} XP total</span>
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <Progress value={percent} className="h-3" indicatorClassName="bg-highlight" />
        <p className="text-sm text-muted-foreground">
          {xpToNext} XP to level {level + 1}
        </p>
      </div>
    </section>
  );
}
