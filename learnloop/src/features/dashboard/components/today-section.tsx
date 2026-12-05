"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { completeLesson } from "@/features/courses/api";
import { showCompletionFeedback } from "@/features/courses/lib/show-completion-feedback";
import { getErrorMessage } from "@/lib/api-client";
import type { FocusLesson } from "../types";
import { DailyGoalCard } from "./daily-goal-card";
import { TodayFocusCard } from "./today-focus-card";

type TodaySectionProps = {
  courseId: string;
  courseTitle: string;
  lessons: FocusLesson[];
  lessonsDoneToday: number;
  dailyGoal: number;
};

export function TodaySection({
  courseId,
  courseTitle,
  lessons,
  lessonsDoneToday,
  dailyGoal,
}: TodaySectionProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isRefreshing, startRefresh] = useTransition();

  const [currentLesson, ...upcoming] = lessons;

  async function handleComplete() {
    if (!currentLesson) return;
    setIsSaving(true);

    try {
      const result = await completeLesson(currentLesson.id);
      showCompletionFeedback(result);
      startRefresh(() => router.refresh());
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <>
      <TodayFocusCard
        className="lg:col-span-2"
        courseId={courseId}
        courseTitle={courseTitle}
        lesson={currentLesson}
        upNext={upcoming.slice(0, 2)}
        isSaving={isSaving || isRefreshing}
        onComplete={handleComplete}
      />
      <DailyGoalCard done={lessonsDoneToday} goal={dailyGoal} />
    </>
  );
}
