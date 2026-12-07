import { TrophyIcon } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { getPercent } from "@/features/courses/lib/progress";
import type { WeeklyChallenge } from "../types";

type WeeklyChallengeCardProps = {
  challenge: WeeklyChallenge;
};

function getMessage(challenge: WeeklyChallenge) {
  if (challenge.beaten) return "চ্যালেঞ্জ জিতে গেছ! 🏆 এখন যা করবে সব নতুন রেকর্ড।";

  const left = challenge.target - challenge.thisWeek;
  if (challenge.lastWeek === 0) return `আর ${left}টা লেসন হলেই এই সপ্তাহের চ্যালেঞ্জ কমপ্লিট।`;
  return `আর ${left}টা লেসন হলেই আগের সপ্তাহ (${challenge.lastWeek}) হেরে ভূত 👻`;
}

export function WeeklyChallengeCard({ challenge }: WeeklyChallengeCardProps) {
  return (
    <section aria-label="সাপ্তাহিক চ্যালেঞ্জ" className="flex flex-col gap-5 rounded-xl border bg-card p-4 sm:p-6">
      <p className="text-sm font-medium text-muted-foreground">গত সপ্তাহকে হারাও 🥊</p>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-5xl font-extrabold">
          {challenge.beaten ? <span className="highlighter">{challenge.thisWeek}</span> : challenge.thisWeek}
        </span>
        <span className="text-muted-foreground">/ {challenge.target} লেসন</span>
        {challenge.beaten && <TrophyIcon className="size-6 self-center text-success" aria-label="জিতেছ" />}
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <Progress
          value={getPercent(Math.min(challenge.thisWeek, challenge.target), challenge.target)}
          className="h-3"
          indicatorClassName={challenge.beaten ? "bg-success" : undefined}
        />
        <p className="text-sm text-muted-foreground">{getMessage(challenge)}</p>
      </div>
    </section>
  );
}
