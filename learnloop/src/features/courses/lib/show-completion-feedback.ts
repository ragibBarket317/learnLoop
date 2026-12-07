import { toast } from "sonner";

import { XP_REWARDS } from "@/features/habits/lib/level";
import { celebrateLesson, celebrateMilestone } from "@/lib/celebrate";
import type { CompleteLessonResult } from "../types";
import {
  courseDoneMessage,
  dailyGoalMessage,
  lessonDoneMessage,
  moduleDoneMessage,
  newBadgeMessage,
} from "./completion-messages";

type FeedbackOptions = {
  /** The course page shows its own dialog for a finished module, so it skips the toast. */
  moduleDialogShown?: boolean;
};

function showMessage({ title, description }: { title: string; description: string }) {
  toast.success(title, { description });
}

/** Confetti and toasts after a lesson is marked done. */
export function showCompletionFeedback(result: CompleteLessonResult, options: FeedbackOptions = {}) {
  const { xpEarned, completedModule } = result;

  if (completedModule || result.courseCompleted) {
    celebrateMilestone();
  } else {
    celebrateLesson();
  }

  if (result.courseCompleted) {
    showMessage(courseDoneMessage(xpEarned));
  } else if (completedModule) {
    if (!options.moduleDialogShown) {
      showMessage(
        moduleDoneMessage(xpEarned, completedModule.title, completedModule.finishedOnTime, XP_REWARDS.moduleOnTime),
      );
    }
  } else if (result.dailyGoalReached) {
    showMessage(dailyGoalMessage(xpEarned, result.streak));
  } else {
    showMessage(lessonDoneMessage(xpEarned));
  }

  for (const badge of result.newBadges) {
    toast(newBadgeMessage(badge));
  }
}
