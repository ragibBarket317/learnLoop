import type { NextBadge } from "../types";
import { BADGE_STAT_LABELS, BADGES, type BadgeStats } from "./badge-definitions";

/**
 * The badge the user is closest to: the highest share of its target done.
 * A small, close reward pulls harder than a big, far one.
 */
export function pickNextBadge(stats: BadgeStats, earnedKeys: string[]): NextBadge | null {
  const candidates = BADGES.filter((badge) => !earnedKeys.includes(badge.key)).map((badge) => {
    const current = Math.min(stats[badge.stat], badge.target);
    return { badge, current, share: current / badge.target };
  });

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => b.share - a.share || a.badge.target - b.badge.target);
  const { badge, current } = candidates[0];

  return {
    key: badge.key,
    title: badge.title,
    description: badge.description,
    icon: badge.icon,
    current,
    target: badge.target,
    unit: BADGE_STAT_LABELS[badge.stat],
  };
}
