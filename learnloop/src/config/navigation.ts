import {
  BarChart3Icon,
  BookOpenIcon,
  HomeIcon,
  MapIcon,
  SettingsIcon,
  TrophyIcon,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

export const mainNav: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: HomeIcon },
  { title: "Courses", href: "/courses", icon: BookOpenIcon },
  { title: "Plans", href: "/plans", icon: MapIcon },
  { title: "Stats", href: "/stats", icon: BarChart3Icon },
  { title: "Awards", href: "/awards", icon: TrophyIcon },
  { title: "Settings", href: "/settings", icon: SettingsIcon },
];
