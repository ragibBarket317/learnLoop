import type { BadgeIcon } from "../types";

export type BadgeStats = {
  lessonsDone: number;
  longestStreak: number;
  modulesDone: number;
  modulesOnTime: number;
  coursesDone: number;
};

export type BadgeDefinition = {
  key: string;
  title: string;
  description: string;
  icon: BadgeIcon;
  /** The badge is earned when this stat reaches `target`. */
  stat: keyof BadgeStats;
  target: number;
};

/** How each stat reads next to a number: "2/3 দিনের স্ট্রিক". */
export const BADGE_STAT_LABELS: Record<keyof BadgeStats, string> = {
  lessonsDone: "লেসন",
  longestStreak: "দিনের স্ট্রিক",
  modulesDone: "মডিউল",
  modulesOnTime: "মডিউল সময়মতো",
  coursesDone: "কোর্স",
};

export const BADGES: BadgeDefinition[] = [
  {
    key: "first_lesson",
    title: "শুরুটা হলো",
    description: "প্রথম লেসনটা শেষ করো",
    icon: "sparkles",
    stat: "lessonsDone",
    target: 1,
  },
  {
    // Motivation usually drops after the first two days, so day three gets its own reward.
    key: "streak_3",
    title: "দুই দিনের পরেও টিকে আছি",
    description: "টানা ৩ দিনের স্ট্রিক রাখো",
    icon: "flame",
    stat: "longestStreak",
    target: 3,
  },
  {
    key: "first_module",
    title: "মডিউল মাস্টার",
    description: "প্রথম মডিউলটা শেষ করো",
    icon: "layers",
    stat: "modulesDone",
    target: 1,
  },
  {
    key: "on_time_1",
    title: "ঘড়ির সাথে রেসে জয়",
    description: "ডেডলাইনের আগে একটা মডিউল শেষ করো",
    icon: "timer",
    stat: "modulesOnTime",
    target: 1,
  },
  {
    key: "streak_7",
    title: "এক সপ্তাহের যোদ্ধা",
    description: "টানা ৭ দিনের স্ট্রিক রাখো",
    icon: "flame",
    stat: "longestStreak",
    target: 7,
  },
  {
    key: "lessons_25",
    title: "সিরিয়াস মোড অন",
    description: "২৫টা লেসন শেষ করো",
    icon: "book",
    stat: "lessonsDone",
    target: 25,
  },
  {
    key: "first_course",
    title: "কোর্স ফিনিশার",
    description: "পুরো একটা কোর্স শেষ করো",
    icon: "graduation",
    stat: "coursesDone",
    target: 1,
  },
  {
    key: "streak_14",
    title: "দুই সপ্তাহ, নো ব্রেক",
    description: "টানা ১৪ দিনের স্ট্রিক রাখো",
    icon: "flame",
    stat: "longestStreak",
    target: 14,
  },
  {
    key: "on_time_5",
    title: "ডেডলাইন কিলার",
    description: "ডেডলাইনের আগে ৫টা মডিউল শেষ করো",
    icon: "rocket",
    stat: "modulesOnTime",
    target: 5,
  },
  {
    key: "streak_30",
    title: "অভ্যাস এখন লকড",
    description: "টানা ৩০ দিনের স্ট্রিক রাখো",
    icon: "zap",
    stat: "longestStreak",
    target: 30,
  },
  {
    key: "lessons_100",
    title: "সেঞ্চুরি!",
    description: "১০০টা লেসন শেষ করো",
    icon: "book",
    stat: "lessonsDone",
    target: 100,
  },
];

export function isBadgeEarned(badge: BadgeDefinition, stats: BadgeStats) {
  return stats[badge.stat] >= badge.target;
}
