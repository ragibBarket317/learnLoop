export type LessonStatus = "not_started" | "in_progress" | "done";

/** A "draft" course is saved but not started: it stays off the dashboard and out of reminders. */
export type CourseStatus = "draft" | "active" | "paused" | "completed";

/** A PDF or image kept with a lesson for revision. It lives on the user's own Cloudinary account. */
export type LessonFile = {
  id: string;
  publicId: string;
  version: number;
  cloudName: string;
  /** Cloudinary's format: "pdf", "jpg", "png", "webp" or "gif". */
  format: string;
  pages: number;
  bytes: number;
  originalName: string;
  uploadedAt: string;
};

export type Lesson = {
  id: string;
  title: string;
  status: LessonStatus;
  completedAt?: string;
  notes?: string;
  files: LessonFile[];
};

export type Module = {
  id: string;
  title: string;
  targetDate?: string;
  lessons: Lesson[];
};

export type Course = {
  id: string;
  title: string;
  author?: string;
  sourceUrl?: string;
  status: CourseStatus;
  startDate: string;
  targetEndDate?: string;
  modules: Module[];
};

export type DeadlineState = "done" | "overdue" | "due_soon" | "on_track" | "none";

export type NextLesson = {
  lesson: Lesson;
  module: Module;
  moduleNumber: number;
};

export type CompleteLessonResult = {
  xpEarned: number;
  streak: number;
  dailyGoalReached: boolean;
  completedModule: { id: string; title: string; lessonsCount: number; finishedOnTime: boolean } | null;
  courseCompleted: boolean;
  newBadges: string[];
};
