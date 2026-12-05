import {
  BookOpenIcon,
  FlameIcon,
  GraduationCapIcon,
  LayersIcon,
  LockIcon,
  SparklesIcon,
  ZapIcon,
} from "lucide-react";

import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { Badge, BadgeIcon } from "../types";

const icons: Record<BadgeIcon, typeof SparklesIcon> = {
  sparkles: SparklesIcon,
  flame: FlameIcon,
  zap: ZapIcon,
  layers: LayersIcon,
  graduation: GraduationCapIcon,
  book: BookOpenIcon,
};

type BadgeTileProps = {
  badge: Badge;
};

export function BadgeTile({ badge }: BadgeTileProps) {
  const isEarned = Boolean(badge.earnedAt);
  const Icon = isEarned ? icons[badge.icon] : LockIcon;

  return (
    <li
      className={cn(
        "flex flex-col items-center gap-3 rounded-xl border bg-card p-5 text-center",
        !isEarned && "border-dashed bg-card/50",
      )}
    >
      <span
        className={cn(
          "flex size-14 items-center justify-center rounded-full",
          isEarned ? "bg-highlight text-highlight-foreground" : "bg-muted text-muted-foreground",
        )}
      >
        <Icon className="size-6" />
      </span>
      <div className="flex flex-col gap-0.5">
        <p className={cn("font-semibold", !isEarned && "text-muted-foreground")}>{badge.title}</p>
        <p className="text-sm text-muted-foreground">{badge.description}</p>
      </div>
      <p className="mt-auto text-xs text-muted-foreground">
        {badge.earnedAt ? `Earned ${formatDate(badge.earnedAt)}` : "Not earned yet"}
      </p>
    </li>
  );
}
