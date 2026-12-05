"use client";

import { FilePenLineIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCourseStatus } from "../../hooks/use-course-status";

type DraftNoticeProps = {
  courseId: string;
};

export function DraftNotice({ courseId }: DraftNoticeProps) {
  const { changeStatus, isChanging } = useCourseStatus(courseId);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-dashed p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <FilePenLineIcon className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          This course is a draft. Edit the outline as much as you like. It stays off your dashboard
          and out of reminders until you start it.
        </p>
      </div>
      <Button className="shrink-0" disabled={isChanging} onClick={() => changeStatus("active")}>
        {isChanging ? "Starting" : "Start course"}
      </Button>
    </div>
  );
}
