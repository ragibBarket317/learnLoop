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
          এই কোর্সটা এখনো খসড়া। আউটলাইন যত খুশি এডিট করো। শুরু না করা পর্যন্ত এটা ড্যাশবোর্ডেও
          আসবে না, রিমাইন্ডারও দেবে না।
        </p>
      </div>
      <Button className="shrink-0" disabled={isChanging} onClick={() => changeStatus("active")}>
        {isChanging ? "Starting" : "Start course"}
      </Button>
    </div>
  );
}
