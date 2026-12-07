import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { NotificationList } from "@/features/notifications/components/notification-list";
import { getNotifications } from "@/features/notifications/queries";

export const metadata: Metadata = {
  title: "নোটিফিকেশন",
};

export default async function NotificationsPage() {
  const notifications = await getNotifications();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="নোটিফিকেশন 🔔" description="রিমাইন্ডার, ডেডলাইন আর ট্রফির খবর, সব এক জায়গায়।" />
      <NotificationList notifications={notifications} />
    </div>
  );
}
