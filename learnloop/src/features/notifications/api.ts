import { api } from "@/lib/api-client";

/** Marks the given notifications as read, or all of them when no ids are given. */
export function markNotificationsRead(ids?: string[]) {
  return api("/notifications/read", { method: "POST", body: { ids } });
}
