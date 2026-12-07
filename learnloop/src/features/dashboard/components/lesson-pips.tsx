import { Progress } from "@/components/ui/progress";
import { getPercent } from "@/features/courses/lib/progress";
import { cn } from "@/lib/utils";

// Past this many lessons the pips get too small to read, so a bar is shown instead.
const MAX_PIPS = 20;

type LessonPipsProps = {
  done: number;
  total: number;
};

/** One mark per lesson in the module: filled when done, like a boss's health bar going down. */
export function LessonPips({ done, total }: LessonPipsProps) {
  const label = `${total}টার মধ্যে ${done}টা লেসন শেষ`;

  if (total > MAX_PIPS) {
    return <Progress value={getPercent(done, total)} className="h-3" aria-label={label} />;
  }

  return (
    <div role="img" aria-label={label} className="flex gap-1">
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={cn("h-3 flex-1 rounded-sm", index < done ? "bg-primary" : "bg-muted")}
        />
      ))}
    </div>
  );
}
