import { BellRingIcon, CalendarClockIcon, ChartLineIcon, TrophyIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { NotificationType } from "../types";

const iconByType = {
  reminder: { icon: BellRingIcon, className: "bg-primary/10 text-primary" },
  deadline: { icon: CalendarClockIcon, className: "bg-warning/15 text-warning" },
  award: { icon: TrophyIcon, className: "bg-highlight/60 text-highlight-foreground" },
  report: { icon: ChartLineIcon, className: "bg-success/12 text-success" },
};

type NotificationIconProps = {
  type: NotificationType;
};

export function NotificationIcon({ type }: NotificationIconProps) {
  const { icon: Icon, className } = iconByType[type];

  return (
    <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", className)}>
      <Icon className="size-4" />
    </span>
  );
}
