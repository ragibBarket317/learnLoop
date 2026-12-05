import { toast } from "sonner";

import { celebrateLesson, celebrateMilestone } from "@/lib/celebrate";
import type { CompleteLessonResult } from "../types";

/** Confetti and toasts after a lesson is marked done. */
export function showCompletionFeedback(result: CompleteLessonResult) {
  if (result.completedModule || result.courseCompleted) {
    celebrateMilestone();
  } else {
    celebrateLesson();
  }

  if (result.courseCompleted) {
    toast.success(`Course complete! +${result.xpEarned} XP`, {
      description: "Your course award is in the trophy room.",
    });
  } else if (result.dailyGoalReached) {
    toast.success(`Daily goal reached! +${result.xpEarned} XP`, {
      description: `Your streak is now ${result.streak} days.`,
    });
  } else if (!result.completedModule) {
    toast.success(`Lesson done! +${result.xpEarned} XP`);
  }

  for (const badge of result.newBadges) {
    toast(`New badge: ${badge}`);
  }
}
