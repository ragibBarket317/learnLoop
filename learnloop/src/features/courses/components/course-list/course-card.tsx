import Link from "next/link";
import { LayersIcon, ListChecksIcon } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { getCourseProgress, getNextLesson } from "../../lib/progress";
import type { Course } from "../../types";
import { CourseStatusBadge } from "../course-status-badge";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  const progress = getCourseProgress(course);
  const next = getNextLesson(course);
  const isCompleted = course.status === "completed";

  return (
    <Link
      href={`/courses/${course.id}`}
      className="group flex flex-col gap-5 rounded-xl border bg-card p-5 transition-colors hover:border-primary/50"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold group-hover:text-primary">{course.title}</h2>
          {course.author && <p className="text-sm text-muted-foreground">{course.author}-এর কোর্স</p>}
        </div>
        <CourseStatusBadge status={course.status} />
      </div>

      <div className="flex gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <LayersIcon className="size-4" />
          {course.modules.length}টা মডিউল
        </span>
        <span className="flex items-center gap-1.5">
          <ListChecksIcon className="size-4" />
          {progress.done}/{progress.total} লেসন
        </span>
      </div>

      <div className="mt-auto flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="line-clamp-1 text-muted-foreground">
            {isCompleted || !next ? "সব লেসন খতম! 🎉" : `এরপর: ${next.lesson.title}`}
          </span>
          <span className="shrink-0 pl-3 font-medium">{progress.percent}%</span>
        </div>
        <Progress
          value={progress.percent}
          indicatorClassName={isCompleted ? "bg-success" : undefined}
        />
      </div>
    </Link>
  );
}
