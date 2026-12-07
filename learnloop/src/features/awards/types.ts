export type BadgeIcon = "sparkles" | "flame" | "zap" | "layers" | "graduation" | "book" | "timer" | "rocket";

export type Badge = {
  key: string;
  title: string;
  description: string;
  icon: BadgeIcon;
  earnedAt?: string;
};

/** The badge the user is closest to earning, with how far along they are. */
export type NextBadge = {
  key: string;
  title: string;
  description: string;
  icon: BadgeIcon;
  current: number;
  target: number;
  /** What is counted, e.g. "day streak" or "lessons". */
  unit: string;
};

export type AwardType = "module" | "course";

export type Award = {
  id: string;
  type: AwardType;
  title: string;
  courseTitle: string;
  lessonsCount: number;
  daysTaken: number;
  earnedAt: string;
};
