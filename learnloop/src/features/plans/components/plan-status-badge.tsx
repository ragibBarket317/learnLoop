import { Badge } from "@/components/ui/badge";
import type { PlanStatus } from "../types";

const statusConfig = {
  active: { label: "Active", variant: "default" },
  paused: { label: "Paused", variant: "secondary" },
  completed: { label: "Completed", variant: "success" },
  archived: { label: "Archived", variant: "outline" },
} as const;

export function PlanStatusBadge({ status }: { status: PlanStatus }) {
  const { label, variant } = statusConfig[status];
  return <Badge variant={variant}>{label}</Badge>;
}
