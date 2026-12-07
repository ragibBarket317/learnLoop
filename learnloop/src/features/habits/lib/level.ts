import type { LevelInfo } from "../types";

export const XP_PER_LEVEL = 150;

export const XP_REWARDS = {
  lesson: 10,
  module: 50,
  /** Extra XP when a module is finished on or before its deadline. */
  moduleOnTime: 25,
  course: 200,
};

export function getLevelInfo(xp: number): LevelInfo {
  const xpIntoLevel = xp % XP_PER_LEVEL;

  return {
    level: Math.floor(xp / XP_PER_LEVEL) + 1,
    xpIntoLevel,
    xpPerLevel: XP_PER_LEVEL,
    percent: Math.round((xpIntoLevel / XP_PER_LEVEL) * 100),
  };
}
