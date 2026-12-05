import { addDays } from "@/lib/dates";

export type StreakState = {
  current: number;
  longest: number;
  lastGoalDate: string | null;
  freezesLeft: number;
};

/**
 * Called when the user reaches the daily goal on `today`.
 * Returns the new streak. One missed day can be covered by a streak freeze.
 */
export function getStreakAfterGoal(streak: StreakState, today: string): StreakState {
  if (streak.lastGoalDate === today) return streak;

  const yesterday = addDays(today, -1);
  const dayBeforeYesterday = addDays(today, -2);

  let current = 1;
  let freezesLeft = streak.freezesLeft;

  if (streak.lastGoalDate === yesterday) {
    current = streak.current + 1;
  } else if (streak.lastGoalDate === dayBeforeYesterday && freezesLeft > 0) {
    current = streak.current + 1;
    freezesLeft -= 1;
  }

  return {
    current,
    longest: Math.max(streak.longest, current),
    lastGoalDate: today,
    freezesLeft,
  };
}

/**
 * The streak to show right now. The stored number is only updated when a goal
 * is reached, so a streak that was broken days ago is shown as 0 here.
 */
export function getVisibleStreak(streak: StreakState, today: string) {
  if (!streak.lastGoalDate) return 0;

  const isStillAlive =
    streak.lastGoalDate === today ||
    streak.lastGoalDate === addDays(today, -1) ||
    (streak.lastGoalDate === addDays(today, -2) && streak.freezesLeft > 0);

  return isStillAlive ? streak.current : 0;
}
