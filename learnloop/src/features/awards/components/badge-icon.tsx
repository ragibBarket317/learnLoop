import {
  BookOpenIcon,
  FlameIcon,
  GraduationCapIcon,
  LayersIcon,
  RocketIcon,
  SparklesIcon,
  TimerIcon,
  ZapIcon,
} from "lucide-react";

import type { BadgeIcon as BadgeIconName } from "../types";

const icons: Record<BadgeIconName, typeof SparklesIcon> = {
  sparkles: SparklesIcon,
  flame: FlameIcon,
  zap: ZapIcon,
  layers: LayersIcon,
  graduation: GraduationCapIcon,
  book: BookOpenIcon,
  timer: TimerIcon,
  rocket: RocketIcon,
};

type BadgeIconProps = {
  icon: BadgeIconName;
  className?: string;
};

export function BadgeIcon({ icon, className }: BadgeIconProps) {
  const Icon = icons[icon];
  return <Icon className={className} />;
}
