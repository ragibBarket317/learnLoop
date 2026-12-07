import { LockIcon } from "lucide-react";

import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { Badge } from "../types";
import { BadgeIcon } from "./badge-icon";

type BadgeTileProps = {
  badge: Badge;
};

export function BadgeTile({ badge }: BadgeTileProps) {
  const isEarned = Boolean(badge.earnedAt);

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
        {isEarned ? <BadgeIcon icon={badge.icon} className="size-6" /> : <LockIcon className="size-6" />}
      </span>
      <div className="flex flex-col gap-0.5">
        <p className={cn("font-semibold", !isEarned && "text-muted-foreground")}>{badge.title}</p>
        <p className="text-sm text-muted-foreground">{badge.description}</p>
      </div>
      <p className="mt-auto text-xs text-muted-foreground">
        {badge.earnedAt ? `পেয়েছ ${formatDate(badge.earnedAt)}` : "এখনো তালা মারা 🔒"}
      </p>
    </li>
  );
}
