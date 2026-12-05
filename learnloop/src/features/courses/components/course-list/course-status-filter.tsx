import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CourseStatus } from "../../types";

export type StatusFilter = "all" | CourseStatus;

const filters: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "completed", label: "Completed" },
  { value: "draft", label: "Drafts" },
];

type CourseStatusFilterProps = {
  value: StatusFilter;
  counts: Record<StatusFilter, number>;
  onChange: (value: StatusFilter) => void;
};

export function CourseStatusFilter({ value, counts, onChange }: CourseStatusFilterProps) {
  return (
    <Tabs value={value} onValueChange={(next) => onChange(next as StatusFilter)}>
      <TabsList className="max-w-full justify-start overflow-x-auto">
        {filters.map((filter) => (
          <TabsTrigger key={filter.value} value={filter.value}>
            {filter.label}
            <span className="text-xs text-muted-foreground">{counts[filter.value]}</span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
