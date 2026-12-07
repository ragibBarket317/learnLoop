import { Suspense } from "react";

import { AppHeader } from "./app-header";
import { AppSidebar } from "./app-sidebar";
import { MobileNav, MobileNavLinks } from "./mobile-nav";
import { PageLoading } from "@/components/shared/page-loading";
import { SidebarStreak } from "@/features/habits/components/sidebar-streak";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />
        <main className="paper-grid flex-1 px-4 pt-6 pb-28 sm:px-6 lg:px-10 lg:pb-12">
          <div className="mx-auto w-full max-w-6xl">
            <Suspense fallback={<PageLoading />}>{children}</Suspense>
          </div>
        </main>
      </div>
      <Suspense fallback={<MobileNavLinks />}>
        <MobileNav
          sidebarFooter={
            <Suspense>
              <SidebarStreak />
            </Suspense>
          }
        />
      </Suspense>
    </div>
  );
}
