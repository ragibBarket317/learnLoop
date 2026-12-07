import type { DailyActivity } from "@/features/habits/types";
import type { ComebackState } from "../types";

/**
 * Whether to greet the user with a "never miss twice" or "welcome back" message.
 * `days` are the last days, oldest first, ending with today.
 */
export function getComebackState(days: DailyActivity[], hasLearnedBefore: boolean): ComebackState {
  const today = days[days.length - 1];
  if (!today || today.lessonsDone > 0 || !hasLearnedBefore) return null;

  let missedDays = 0;
  for (let index = days.length - 2; index >= 0; index--) {
    if (days[index].lessonsDone > 0) break;
    missedDays += 1;
  }

  if (missedDays === 0) return null;
  if (missedDays === 1) return { kind: "never_miss_twice" };

  return { kind: "welcome_back", missedDays };
}
