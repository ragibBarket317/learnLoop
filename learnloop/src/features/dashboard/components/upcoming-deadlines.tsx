import Link from "next/link";
import { CalendarCheckIcon } from "lucide-react";

import { DeadlineBadge } from "@/features/courses/components/deadline-badge";
import { getDeadlineState, getModuleProgress } from "@/features/courses/lib/progress";
import type { Course } from "@/features/courses/types";

const MAX_ITEMS = 3;

type UpcomingDeadlinesProps = {
  courses: Course[];
};

function getDeadlineItems(courses: Course[]) {
  return courses
    .flatMap((course) =>
      course.modules.map((module) => ({
        course,
        module,
        state: getDeadlineState(module),
      })),
    )
    .filter((item) => item.state === "overdue" || item.state === "due_soon")
    .sort((a, b) => (a.module.targetDate ?? "").localeCompare(b.module.targetDate ?? ""))
    .slice(0, MAX_ITEMS);
}

export function UpcomingDeadlines({ courses }: UpcomingDeadlinesProps) {
  const items = getDeadlineItems(courses);

  return (
    <section aria-label="ডেডলাইন" className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:p-6">
      <p className="text-sm font-medium text-muted-foreground">ডেডলাইন ⏳</p>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <CalendarCheckIcon className="size-6" />
          এই সপ্তাহে কোনো ডেডলাইন নেই। আরাম! 😌
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {items.map(({ course, module, state }) => {
            const { done, total } = getModuleProgress(module);

            return (
              <li key={module.id}>
                <Link href={`/courses/${course.id}`} className="group flex flex-col gap-1.5">
                  <span className="line-clamp-1 text-sm font-medium group-hover:text-primary">
                    {module.title}
                  </span>
                  <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <DeadlineBadge state={state} targetDate={module.targetDate} />
                    আর {total - done}টা লেসন বাকি
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
