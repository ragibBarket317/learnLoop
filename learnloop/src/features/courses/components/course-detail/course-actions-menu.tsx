"use client";

import { useState } from "react";
import {
  CalendarRangeIcon,
  EllipsisIcon,
  FilePenLineIcon,
  PauseIcon,
  PlayIcon,
  Trash2Icon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCourseStatus } from "../../hooks/use-course-status";
import type { Course } from "../../types";
import { DeleteCourseDialog } from "./delete-course-dialog";
import { ScheduleDialog } from "./schedule-dialog";

type CourseActionsMenuProps = {
  course: Course;
};

export function CourseActionsMenu({ course }: CourseActionsMenuProps) {
  const [openDialog, setOpenDialog] = useState<"schedule" | "delete" | null>(null);
  const { changeStatus } = useCourseStatus(course.id);

  const isDraft = course.status === "draft";
  const isPaused = course.status === "paused";
  const isInProgress = course.status === "active" || isPaused;

  function togglePause() {
    if (isPaused) changeStatus("active", "Course resumed");
    else changeStatus("paused");
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Course actions">
            <EllipsisIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setOpenDialog("schedule")}>
            <CalendarRangeIcon />
            Plan module deadlines
          </DropdownMenuItem>
          {isDraft && (
            <DropdownMenuItem onSelect={() => changeStatus("active")}>
              <PlayIcon />
              Start course
            </DropdownMenuItem>
          )}
          {isInProgress && (
            <DropdownMenuItem onSelect={togglePause}>
              {isPaused ? <PlayIcon /> : <PauseIcon />}
              {isPaused ? "Resume course" : "Pause course"}
            </DropdownMenuItem>
          )}
          {isInProgress && (
            <DropdownMenuItem onSelect={() => changeStatus("draft")}>
              <FilePenLineIcon />
              Move to drafts
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-destructive focus:text-destructive [&_svg]:text-destructive"
            onSelect={() => setOpenDialog("delete")}
          >
            <Trash2Icon />
            Delete course
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ScheduleDialog
        course={course}
        open={openDialog === "schedule"}
        onOpenChange={(open) => setOpenDialog(open ? "schedule" : null)}
      />
      <DeleteCourseDialog
        course={course}
        open={openDialog === "delete"}
        onOpenChange={(open) => setOpenDialog(open ? "delete" : null)}
      />
    </>
  );
}
