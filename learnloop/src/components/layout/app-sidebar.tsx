import { Suspense } from "react";

import { Logo } from "./logo";
import { SidebarNav, SidebarNavLinks } from "./sidebar-nav";
import { SidebarStreak } from "@/features/habits/components/sidebar-streak";

export function AppSidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r bg-card px-4 py-5 lg:flex">
      <Logo className="px-2" />
      <div className="mt-8 flex-1">
        <Suspense fallback={<SidebarNavLinks />}>
          <SidebarNav />
        </Suspense>
      </div>
      <Suspense>
        <SidebarStreak />
      </Suspense>
    </aside>
  );
}
