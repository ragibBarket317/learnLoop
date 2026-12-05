import { Suspense } from "react";

import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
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
      <NotificationBell notifications={notifications} />
      <UserMenu name={user.name} email={user.email} />
    </>
  );
}

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-background/90 px-4 backdrop-blur sm:px-6 lg:px-10">
      <Logo className="lg:hidden" />
      <div className="ml-auto flex items-center gap-1">
        <ThemeToggle />
        <Suspense fallback={<div className="size-9" />}>
          <HeaderActions />
        </Suspense>
      </div>
    </header>
  );
}
