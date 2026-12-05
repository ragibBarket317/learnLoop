export type BadgeIcon = "sparkles" | "flame" | "zap" | "layers" | "graduation" | "book";

export type Badge = {
  key: string;
  title: string;
  description: string;
  icon: BadgeIcon;
  earnedAt?: string;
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
