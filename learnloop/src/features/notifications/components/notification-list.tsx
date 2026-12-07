"use client";

import { BellOffIcon } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNotifications } from "../hooks/use-notifications";
import type { AppNotification } from "../types";
import { NotificationItem } from "./notification-item";

type NotificationListProps = {
  notifications: AppNotification[];
};

export function NotificationList({ notifications: initialNotifications }: NotificationListProps) {
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotifications(initialNotifications);

  const unread = notifications.filter((item) => !item.read);

  return (
    <Tabs defaultValue="all">
      <div className="mb-4 flex items-center justify-between gap-2">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
        </TabsList>
        <Button variant="outline" size="sm" onClick={markAllAsRead} disabled={unreadCount === 0}>
          Mark all as read
        </Button>
      </div>

      <TabsContent value="all">
        <NotificationGroup items={notifications} onOpen={markAsRead} />
      </TabsContent>
      <TabsContent value="unread">
        <NotificationGroup items={unread} onOpen={markAsRead} />
      </TabsContent>
    </Tabs>
  );
}

type NotificationGroupProps = {
  items: AppNotification[];
  onOpen: (id: string) => void;
};

function NotificationGroup({ items, onOpen }: NotificationGroupProps) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={BellOffIcon}
        title="সব ক্লিয়ার! কিছুই বাকি নেই 😌"
        description="নতুন রিমাইন্ডার, ডেডলাইন আর ট্রফির খবর এখানে আসবে।"
      />
    );
  }

  return (
    <div className="flex flex-col gap-1 rounded-xl border bg-card p-2">
      {items.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} onOpen={onOpen} />
      ))}
    </div>
  );
}
