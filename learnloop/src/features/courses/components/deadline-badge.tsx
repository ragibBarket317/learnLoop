import { CalendarIcon, CheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { daysUntil, formatDate, formatRelativeDay } from "@/lib/dates";
import type { DeadlineState } from "../types";

type DeadlineBadgeProps = {
  state: DeadlineState;
  targetDate?: string;
};

export function DeadlineBadge({ state, targetDate }: DeadlineBadgeProps) {
  if (state === "done") {
    return (
      <Badge variant="success">
        <CheckIcon />
        Completed
      </Badge>
    );
  }

  if (!targetDate || state === "none") {
    return <Badge variant="secondary">No deadline</Badge>;
  }

  if (state === "overdue") {
    return (
      <Badge variant="destructive">
        <CalendarIcon />
        Overdue by {Math.abs(daysUntil(targetDate))} days
      </Badge>
    );
  }

  if (state === "due_soon") {
    return (
      <Badge variant="warning">
        <CalendarIcon />
        Due {formatRelativeDay(targetDate)}
      </Badge>
    );
  }

  return (
    <Badge variant="secondary">
      <CalendarIcon />
      Due {formatDate(targetDate)}
    </Badge>
  );
}
