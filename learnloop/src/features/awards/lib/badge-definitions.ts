import type { BadgeIcon } from "../types";

export type BadgeStats = {
  lessonsDone: number;
  longestStreak: number;
  modulesDone: number;
  coursesDone: number;
};

type BadgeDefinition = {
  key: string;
  title: string;
  description: string;
  icon: BadgeIcon;
  isEarned: (stats: BadgeStats) => boolean;
};

export const BADGES: BadgeDefinition[] = [
  {
    key: "first_lesson",
    title: "First step",
    description: "Finish your first lesson",
    icon: "sparkles",
    isEarned: (stats) => stats.lessonsDone >= 1,
  },
  {
    key: "streak_7",
    title: "One week strong",
    description: "Keep a 7-day streak",
    icon: "flame",
    isEarned: (stats) => stats.longestStreak >= 7,
  },
  {
    key: "first_module",
    title: "Module done",
    description: "Finish your first module",
    icon: "layers",
    isEarned: (stats) => stats.modulesDone >= 1,
  },
  {
    key: "first_course",
    title: "Course finisher",
    description: "Finish a whole course",
    icon: "graduation",
    isEarned: (stats) => stats.coursesDone >= 1,
  },
  {
    key: "streak_30",
    title: "Habit locked in",
    description: "Keep a 30-day streak",
    icon: "zap",
    isEarned: (stats) => stats.longestStreak >= 30,
  },
  {
    key: "lessons_100",
    title: "Hundred lessons",
    description: "Finish 100 lessons",
    icon: "book",
    isEarned: (stats) => stats.lessonsDone >= 100,
  },
];
