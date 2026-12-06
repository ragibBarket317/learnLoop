import { Badge } from "@/components/ui/badge";
import type { BookStatus } from "../types";

const statusConfig = {
  reading: { label: "Reading", variant: "default" },
  paused: { label: "Paused", variant: "secondary" },
  finished: { label: "Finished", variant: "success" },
} as const;

export function BookStatusBadge({ status }: { status: BookStatus }) {
  const { label, variant } = statusConfig[status];
  return <Badge variant={variant}>{label}</Badge>;
}
