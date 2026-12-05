import Link from "next/link";

import { Progress } from "@/components/ui/progress";
import { getCourseProgress, getNextLesson } from "../lib/progress";
import type { Course } from "../types";

type CourseProgressRowProps = {
  course: Course;
};

export function CourseProgressRow({ course }: CourseProgressRowProps) {
  const progress = getCourseProgress(course);
  const next = getNextLesson(course);

  return (
    <Link href={`/courses/${course.id}`} className="group flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-medium group-hover:text-primary">{course.title}</span>
        <span className="text-sm text-muted-foreground">{progress.percent}%</span>
      </div>
      <Progress value={progress.percent} />
      <p className="line-clamp-1 text-sm text-muted-foreground">
        {next ? `Next: ${next.lesson.title}` : "All lessons done"}
      </p>
    </Link>
  );
}
