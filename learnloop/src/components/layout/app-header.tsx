import { Suspense } from "react";

import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { HeaderPoints } from "@/features/habits/components/header-points";
import { NotificationBell } from "@/features/notifications/components/notification-bell";
import { getNotifications } from "@/features/notifications/queries";
import { UserMenu } from "@/features/user/components/user-menu";
import { getCurrentUser } from "@/features/user/queries";

async function HeaderActions() {
  const [user, notifications] = await Promise.all([
    getCurrentUser(),
    getNotifications(),
  ]);

  return (
    <>
      <HeaderPoints xp={user.xp} streak={user.streak.current} />
      <NotificationBell notifications={notifications} />
      <UserMenu name={user.name} email={user.email} />
    </>
  );
}

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-background/90 px-4 backdrop-blur sm:px-6 lg:px-10">
      <Logo className="lg:hidden" hideNameOnMobile />
      <div className="ml-auto flex items-center gap-1">
        {/* On phones the theme toggle lives in the "More" menu to save space. */}
        <div className="hidden sm:block">
          <ThemeToggle />
        </div>
        <Suspense fallback={<div className="h-9 w-32" />}>
          <HeaderActions />
        </Suspense>
      </div>
    </header>
  );
}
