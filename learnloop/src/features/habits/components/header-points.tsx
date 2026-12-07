import Link from "next/link";
import { FlameIcon, ZapIcon } from "lucide-react";

import { getLevelInfo } from "../lib/level";

type HeaderPointsProps = {
  xp: number;
  streak: number;
};

export function HeaderPoints({ xp, streak }: HeaderPointsProps) {
  const { level, xpIntoLevel, xpPerLevel, percent } = getLevelInfo(xp);
  const xpToNext = xpPerLevel - xpIntoLevel;
  const summary = `${xp} XP, লেভেল ${level}। আর ${xpToNext} XP হলেই লেভেল আপ! স্ট্রিক ${streak} দিন।`;

  return (
    <Link
      href="/awards"
      title={summary}
      aria-label={summary}
      className="mr-1 flex items-center gap-1 rounded-full border bg-card py-1 pr-1 pl-3 text-sm font-semibold outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/40"
    >
      <span className="flex items-center gap-1">
        <FlameIcon className="size-4 text-warning" />
        {streak}
      </span>
      <span className="mx-1.5 h-4 w-px bg-border" />
      <span className="flex items-center gap-1">
        <ZapIcon className="size-4 fill-highlight text-highlight-foreground" />
        {xp}
        <span className="hidden font-normal text-muted-foreground sm:inline">XP</span>
      </span>
      <span className="relative ml-1.5 flex size-7 items-center justify-center rounded-full bg-highlight text-xs font-bold text-highlight-foreground">
        {/* The ring fills up as the level fills up. */}
        <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={`${percent} 100`}
            pathLength={100}
          />
        </svg>
        {level}
      </span>
    </Link>
  );
}
