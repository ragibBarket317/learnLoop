export type FocusLesson = {
  id: string;
  title: string;
  moduleTitle: string;
  moduleNumber: number;
};

/** Shown on the dashboard when the user hasn't learned today after missing days. */
export type ComebackState =
  | { kind: "never_miss_twice" }
  | { kind: "welcome_back"; missedDays: number }
  | null;

type ModuleChallengeBase = {
  courseId: string;
  courseTitle: string;
  moduleNumber: number;
  moduleTitle: string;
  lessonsDone: number;
  lessonsTotal: number;
  lessonsLeft: number;
};

export type ModuleChallenge = ModuleChallengeBase &
  (
    | { state: "no_deadline" }
    | { state: "overdue"; daysLeft: number }
    | { state: "racing"; daysLeft: number; lessonsPerDay: number }
  );

export type WeeklyChallenge = {
  thisWeek: number;
  lastWeek: number;
  /** Lessons needed in the last 7 days to beat the 7 before. */
  target: number;
  beaten: boolean;
};
