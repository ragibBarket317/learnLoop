import "server-only";

import { requireSessionUser } from "@/server/auth/session";
import { toUserDto } from "@/server/mappers/user.mapper";

export async function getCurrentUser() {
  const user = await requireSessionUser();
  return toUserDto(user);
}
