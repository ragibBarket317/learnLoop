"use client";

import { useState } from "react";

import { markNotificationsRead } from "../api";
import type { AppNotification } from "../types";

export function useNotifications(initialNotifications: AppNotification[]) {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((item) => !item.read).length;

  function markAsRead(id: string) {
    const notification = notifications.find((item) => item.id === id);
    if (!notification || notification.read) return;

    setNotifications((items) =>
      items.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
    markNotificationsRead([id]).catch(() => undefined);
  }

  function markAllAsRead() {
    setNotifications((items) => items.map((item) => ({ ...item, read: true })));
    markNotificationsRead().catch(() => undefined);
  }

  return { notifications, unreadCount, markAsRead, markAllAsRead };
}
