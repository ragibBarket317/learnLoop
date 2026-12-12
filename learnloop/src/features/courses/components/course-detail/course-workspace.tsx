"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-client";
import { startOfToday, toDateKey } from "@/lib/dates";
import { useCourse } from "../../hooks/use-course";
import { getLearningPace, predictFinishDates } from "../../lib/predict-finish";
import { LESSON_UNDONE_MESSAGE } from "../../lib/completion-messages";
import { showCompletionFeedback } from "../../lib/show-completion-feedback";
import type { CompleteLessonResult, Course } from "../../types";
import { CourseOverview } from "./course-overview";
import { ModuleCompleteDialog } from "./module-complete-dialog";
import { ModuleList } from "./module-list";

type CompletedModule = NonNullable<CompleteLessonResult["completedModule"]>;

type CourseWorkspaceProps = {
  initialCourse: Course;
  dailyGoal: number;
};

export function CourseWorkspace({ initialCourse, dailyGoal }: CourseWorkspaceProps) {
  const router = useRouter();
  const { course, toggleLesson, saveNotes, setLessonFiles } = useCourse(initialCourse);
  const [completedModule, setCompletedModule] = useState<CompletedModule | null>(null);

  const today = toDateKey(startOfToday());
  const pace = getLearningPace(course, today, dailyGoal);
  const prediction = predictFinishDates(course, pace.lessonsPerDay, today);

  async function handleToggleLesson(lessonId: string) {
    try {
      const result = await toggleLesson(lessonId);
      // Updates the points and streak in the header.
      router.refresh();

      if (!result) {
        toast(LESSON_UNDONE_MESSAGE);
        return;
      }

      showCompletionFeedback(result, { moduleDialogShown: true });
      if (result.completedModule) setCompletedModule(result.completedModule);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  async function handleSaveNotes(lessonId: string, notes: string) {
    try {
      await saveNotes(lessonId, notes);
      toast.success("নোট সেভ হয়ে গেছে 📝");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <>
      <CourseOverview course={course} pace={pace} predictedDate={prediction.courseDate} />
      <ModuleList
        courseId={course.id}
        modules={course.modules}
        predictedDates={prediction.moduleDates}
        onToggleLesson={handleToggleLesson}
        onSaveNotes={handleSaveNotes}
        onFilesChange={setLessonFiles}
      />
      <ModuleCompleteDialog
        completedModule={completedModule}
        courseTitle={course.title}
        onClose={() => setCompletedModule(null)}
      />
    </>
  );
}
