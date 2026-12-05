import "server-only";

import type { AppNotification, NotificationType } from "@/features/notifications/types";
import { Notification, type NotificationDocument } from "../models/notification.model";
import type { UserDocument } from "../models/user.model";

const LIST_LIMIT = 50;

type NewNotification = {
  type: NotificationType;
  title: string;
  body: string;
  href?: string;
  dedupeKey: string;
};

function toNotificationDto(notification: NotificationDocument): AppNotification {
  return {
    id: notification.id,
    type: notification.type,
    title: notification.title,
    body: notification.body,
    href: notification.href ?? undefined,
    createdAt: notification.createdAt.toISOString(),
    read: notification.read,
  };
}

/**
 * Creates a notification unless one with the same dedupeKey already exists.
 * Returns the new notification, or null when it was a duplicate.
 */
export async function createNotification(user: UserDocument, input: NewNotification) {
  const { dedupeKey, ...fields } = input;

  const result = await Notification.updateOne(
    { userId: user._id, dedupeKey },
    { $setOnInsert: { ...fields, href: fields.href ?? null } },
    { upsert: true },
  );

  if (result.upsertedCount === 0) return null;

  return Notification.findOne({ userId: user._id, dedupeKey });
}

export async function listNotifications(user: UserDocument) {
  const notifications = await Notification.find({ userId: user._id })
    .sort({ createdAt: -1 })
    .limit(LIST_LIMIT);

  return notifications.map(toNotificationDto);
}

/** Marks the given notifications as read, or all of them when no ids are given. */
export async function markNotificationsRead(user: UserDocument, ids?: string[]) {
  const filter = ids?.length ? { userId: user._id, _id: { $in: ids } } : { userId: user._id };
  await Notification.updateMany(filter, { read: true });
}
