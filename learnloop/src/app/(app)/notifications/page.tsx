import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { NotificationList } from "@/features/notifications/components/notification-list";
import { getNotifications } from "@/features/notifications/queries";

export const metadata: Metadata = {
  title: "Notifications",
};

export default async function NotificationsPage() {
  const notifications = await getNotifications();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Notifications" description="Reminders, deadlines and awards in one place." />
      <NotificationList notifications={notifications} />
    </div>
  );
}
