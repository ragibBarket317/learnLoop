"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-client";
import { updateCourse } from "../api";
import type { CourseStatus } from "../types";

const successMessages: Record<CourseStatus, string> = {
  draft: "Moved to drafts",
  active: "Course started",
  paused: "Course paused",
  completed: "Course completed",
};

/** Changes a course's status, shows a toast and reloads the page data. */
export function useCourseStatus(courseId: string) {
  const router = useRouter();
  const [isChanging, setIsChanging] = useState(false);

  async function changeStatus(status: CourseStatus, message = successMessages[status]) {
    setIsChanging(true);

    try {
      await updateCourse(courseId, { status });
      toast.success(message);
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsChanging(false);
    }
  }

  return { changeStatus, isChanging };
}
