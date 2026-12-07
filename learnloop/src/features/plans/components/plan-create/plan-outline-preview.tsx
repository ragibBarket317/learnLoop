import { FlagIcon } from "lucide-react";

import { formatDate } from "@/lib/dates";
import type { MilestoneInput } from "../../schemas";

export function PlanOutlinePreview({ milestones }: { milestones: MilestoneInput[] }) {
  const taskCount = milestones.reduce((sum, item) => sum + item.tasks.length, 0);

  return (
    <aside className="flex flex-col gap-3 rounded-xl border bg-card p-5 lg:sticky lg:top-6 lg:self-start">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-semibold">প্রিভিউ</h2>
        <span className="text-sm text-muted-foreground">
          {milestones.length}টা মাইলস্টোন · {taskCount}টা কাজ
        </span>
      </div>

      {milestones.length === 0 ? (
        <p className="text-sm text-muted-foreground">লিখতে থাকো, মাইলস্টোনগুলো এখানে ভেসে উঠবে ✨</p>
      ) : (
        <ol className="flex max-h-[32rem] flex-col gap-4 overflow-y-auto pr-1">
          {milestones.map((milestone, index) => (
            <li key={index} className="flex flex-col gap-1.5">
              <div className="flex items-start gap-2">
                <FlagIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <span className="text-sm font-medium">{milestone.title}</span>
                {milestone.targetDate && (
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                    {formatDate(milestone.targetDate)}
                  </span>
                )}
              </div>
              {milestone.tasks.length > 0 && (
                <ul className="ml-6 flex list-disc flex-col gap-0.5 pl-4 text-sm text-muted-foreground">
                  {milestone.tasks.map((task, taskIndex) => (
                    <li key={taskIndex}>{task}</li>
                  ))}
                </ul>
              )}
              {milestone.gate && (
                <p className="ml-6 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">পার হওয়ার শর্ত:</span> {milestone.gate}
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}
