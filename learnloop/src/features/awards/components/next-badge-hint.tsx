import Link from "next/link";

import type { NextBadge } from "../types";
import { BadgeIcon } from "./badge-icon";

type NextBadgeHintProps = {
  badge: NextBadge | null;
};

export function NextBadgeHint({ badge }: NextBadgeHintProps) {
  if (!badge) return null;

  return (
    <Link href="/awards" className="group flex items-center gap-3 border-t pt-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-primary/40 text-primary">
        <BadgeIcon icon={badge.icon} className="size-5" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-sm font-medium group-hover:text-primary">পরের ব্যাজ: {badge.title}</span>
        <span className="text-xs text-muted-foreground">
          {badge.current}/{badge.target} {badge.unit} · {badge.description}
        </span>
      </span>
    </Link>
  );
}
