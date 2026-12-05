import "server-only";

import { requireSessionUser } from "@/server/auth/session";
import { listNotifications } from "@/server/services/notification.service";

export async function getNotifications() {
  const user = await requireSessionUser();
  return listNotifications(user);
}
