import { Badge } from "@/components/ui/badge";
import type { CourseStatus } from "../types";

const statusConfig = {
  draft: { label: "Draft", variant: "outline" },
  active: { label: "Active", variant: "default" },
  paused: { label: "Paused", variant: "secondary" },
  completed: { label: "Completed", variant: "success" },
} as const;

type CourseStatusBadgeProps = {
  status: CourseStatus;
};

export function CourseStatusBadge({ status }: CourseStatusBadgeProps) {
  const { label, variant } = statusConfig[status];

  return <Badge variant={variant}>{label}</Badge>;
}
