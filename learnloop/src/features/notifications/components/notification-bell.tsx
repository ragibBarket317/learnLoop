"use client";

import Link from "next/link";
import { BellIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useNotifications } from "../hooks/use-notifications";
import type { AppNotification } from "../types";
import { NotificationItem } from "./notification-item";

const PREVIEW_COUNT = 4;

type NotificationBellProps = {
  notifications: AppNotification[];
};

export function NotificationBell({ notifications: initialNotifications }: NotificationBellProps) {
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotifications(initialNotifications);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <BellIcon />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-white">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[min(24rem,calc(100vw-2rem))] p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <p className="font-semibold">Notifications</p>
          {unreadCount > 0 && (
            <Button variant="link" size="sm" className="h-auto px-0" onClick={markAllAsRead}>
              Mark all as read
            </Button>
          )}
        </div>
        <div className="flex max-h-96 flex-col gap-1 overflow-y-auto p-2">
          {notifications.slice(0, PREVIEW_COUNT).map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onOpen={markAsRead}
            />
          ))}
        </div>
        <div className="border-t p-2">
          <Button variant="ghost" className="w-full" asChild>
            <Link href="/notifications">See all notifications</Link>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
