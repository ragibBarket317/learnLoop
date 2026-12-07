import Link from "next/link";
import { SwordsIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ModuleChallenge } from "../types";
import { LessonPips } from "./lesson-pips";
import { ModuleChallengeStatus } from "./module-challenge-status";

type ModuleChallengeCardProps = {
  challenge: ModuleChallenge;
  className?: string;
};

export function ModuleChallengeCard({ challenge, className }: ModuleChallengeCardProps) {
  return (
    <section
      aria-labelledby="module-challenge-title"
      className={cn("flex flex-col gap-4 rounded-xl border bg-card p-4 sm:p-6", className)}
    >
      <div className="flex items-center justify-between gap-2 text-sm">
        <p className="flex items-center gap-1.5 font-medium text-muted-foreground">
          <SwordsIcon className="size-4" />
          মডিউল চ্যালেঞ্জ ⚔️
        </p>
        <Link href={`/courses/${challenge.courseId}`} className="line-clamp-1 text-primary hover:underline">
          {challenge.courseTitle}
        </Link>
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <h2 id="module-challenge-title" className="line-clamp-2 text-lg font-semibold">
          মডিউল {challenge.moduleNumber}: {challenge.moduleTitle}
        </h2>
        <span className="shrink-0 text-sm text-muted-foreground">
          <span className="font-display text-2xl font-bold text-foreground">{challenge.lessonsLeft}</span> বাকি
        </span>
      </div>

      <LessonPips done={challenge.lessonsDone} total={challenge.lessonsTotal} />
      <ModuleChallengeStatus challenge={challenge} />
    </section>
  );
}
