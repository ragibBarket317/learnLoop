import { AwardIcon, GraduationCapIcon } from "lucide-react";

import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { AwardType } from "../types";

type AwardCardProps = {
  ref?: React.Ref<HTMLDivElement>;
  type: AwardType;
  title: string;
  courseTitle: string;
  lessonsCount: number;
  daysTaken?: number;
  earnedAt: string;
  className?: string;
};

export function AwardCard({
  ref,
  type,
  title,
  courseTitle,
  lessonsCount,
  daysTaken,
  earnedAt,
  className,
}: AwardCardProps) {
  const isCourse = type === "course";
  const Icon = isCourse ? GraduationCapIcon : AwardIcon;

  return (
    <div
      ref={ref}
      className={cn(
        "paper-grid relative flex flex-col gap-5 overflow-hidden rounded-xl border-2 bg-card p-6",
        isCourse ? "border-highlight" : "border-primary/30",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "flex size-11 items-center justify-center rounded-full",
            isCourse ? "bg-highlight text-highlight-foreground" : "bg-primary text-primary-foreground",
          )}
        >
          <Icon className="size-5" />
        </span>
        <span className="font-display text-sm font-bold text-muted-foreground">
          {siteConfig.name}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-muted-foreground">
          {isCourse ? "Course completed" : "Module completed"}
        </p>
        <h3 className="text-xl leading-snug font-bold">
          <span className="highlighter">{title}</span>
        </h3>
        {!isCourse && <p className="text-sm text-muted-foreground">{courseTitle}</p>}
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span>
          <strong>{lessonsCount}</strong> lessons
        </span>
        {daysTaken !== undefined && (
          <span>
            <strong>{daysTaken}</strong> days
          </span>
        )}
        <span className="text-muted-foreground">{formatDate(earnedAt)}</span>
      </div>
    </div>
  );
}
