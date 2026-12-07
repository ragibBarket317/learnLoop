import Link from "next/link";

import { formatTimeAgo } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { AppNotification } from "../types";
import { NotificationIcon } from "./notification-icon";

type NotificationItemProps = {
  notification: AppNotification;
  onOpen?: (id: string) => void;
};

export function NotificationItem({ notification, onOpen }: NotificationItemProps) {
  return (
    <Link
      href={notification.href ?? "#"}
      onClick={() => onOpen?.(notification.id)}
      className={cn(
        "flex gap-3 rounded-lg p-3 transition-colors hover:bg-accent",
        !notification.read && "bg-primary/5",
      )}
    >
      <NotificationIcon type={notification.type} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium">{notification.title}</p>
          {!notification.read && (
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" aria-label="এখনো পড়োনি" />
          )}
        </div>
        <p className="text-sm text-muted-foreground">{notification.body}</p>
        <p className="text-xs text-muted-foreground">{formatTimeAgo(notification.createdAt)}</p>
      </div>
    </Link>
  );
}
