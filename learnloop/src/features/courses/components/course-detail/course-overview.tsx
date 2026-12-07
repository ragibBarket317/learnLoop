import { ExternalLinkIcon } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { getCourseProgress } from "../../lib/progress";
import type { LearningPace } from "../../lib/predict-finish";
import type { Course } from "../../types";
import { CourseStatusBadge } from "../course-status-badge";
import { CourseActionsMenu } from "./course-actions-menu";
import { DraftNotice } from "./draft-notice";
import { FinishStats } from "./finish-stats";
import { OverviewStat } from "./overview-stat";

type CourseOverviewProps = {
  course: Course;
  pace: LearningPace;
  predictedDate: string | null;
};

export function CourseOverview({ course, pace, predictedDate }: CourseOverviewProps) {
  const progress = getCourseProgress(course);

  return (
    <section className="mb-6 flex flex-col gap-6 rounded-xl border bg-card p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold sm:text-3xl">{course.title}</h1>
            <CourseStatusBadge status={course.status} />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {course.author && <span>{course.author}-এর কোর্স</span>}
            {course.sourceUrl && (
              <a
                href={course.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-primary hover:underline"
              >
                কোর্স পেজ
                <ExternalLinkIcon className="size-3.5" />
              </a>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <p className="font-display text-4xl font-extrabold">{progress.percent}%</p>
          <CourseActionsMenu course={course} />
        </div>
      </div>

      {course.status === "draft" && <DraftNotice courseId={course.id} />}

      <Progress value={progress.percent} className="h-3" />

      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <OverviewStat label="লেসন শেষ" value={`${progress.total}টার মধ্যে ${progress.done}টা`} />
        <OverviewStat label="লেসন বাকি" value={progress.remaining} />
        <FinishStats
          predictedDate={predictedDate}
          targetEndDate={course.targetEndDate}
          pace={pace}
        />
      </dl>
    </section>
  );
}
