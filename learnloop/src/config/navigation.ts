import {
  BarChart3Icon,
  BookOpenIcon,
  HomeIcon,
  LibraryIcon,
  MapIcon,
  SettingsIcon,
  TrophyIcon,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Shown in the mobile bottom bar. The rest open from the "More" menu. */
  inBottomNav?: boolean;
};

export const mainNav: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: HomeIcon, inBottomNav: true },
  { title: "Courses", href: "/courses", icon: BookOpenIcon, inBottomNav: true },
  { title: "Books", href: "/books", icon: LibraryIcon, inBottomNav: true },
  { title: "Plans", href: "/plans", icon: MapIcon, inBottomNav: true },
  { title: "Stats", href: "/stats", icon: BarChart3Icon },
  { title: "Awards", href: "/awards", icon: TrophyIcon },
  { title: "Settings", href: "/settings", icon: SettingsIcon },
];

export const bottomNav = mainNav.filter((item) => item.inBottomNav);
