import { TrendingUpIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/dates";

type PredictedDateBadgeProps = {
  date: string;
};

/** A module date guessed from the user's pace. It moves as they speed up or slow down. */
export function PredictedDateBadge({ date }: PredictedDateBadgeProps) {
  return (
    <Badge variant="outline" title="Based on your learning pace">
      <TrendingUpIcon />
      Expected {formatDate(date)}
    </Badge>
  );
}
