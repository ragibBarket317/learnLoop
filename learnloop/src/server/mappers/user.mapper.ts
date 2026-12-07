import "server-only";

import { getVisibleStreak } from "@/features/habits/lib/streak";
import type { User } from "@/features/user/types";
import { getDateKeyInTimeZone } from "@/lib/dates";
import type { UserDocument } from "../models/user.model";

export function getUserToday(user: UserDocument) {
  return getDateKeyInTimeZone(new Date(), user.timezone);
}

export function toUserDto(user: UserDocument): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    timezone: user.timezone,
    dailyGoal: user.dailyGoal,
    motivation: user.motivation ?? "",
    teachingStyle: user.teachingStyle ?? "",
    xp: user.xp,
    streak: {
      current: getVisibleStreak(user.streak, getUserToday(user)),
      longest: user.streak.longest,
      freezesLeft: user.streak.freezesLeft,
    },
    notifications: {
      dailyReminder: user.notifications.dailyReminder,
      deadlineAlerts: user.notifications.deadlineAlerts,
      weeklyReport: user.notifications.weeklyReport,
      emailEnabled: user.notifications.emailEnabled,
    },
    claudeConnected: Boolean(user.mcpTokenHash),
    cloudinary: {
      connected: Boolean(
        user.cloudinary?.cloudName && user.cloudinary.apiKey && user.cloudinary.apiSecretEncrypted,
      ),
      cloudName: user.cloudinary?.cloudName ?? undefined,
      apiKeyHint: user.cloudinary?.apiKey ? `••••${user.cloudinary.apiKey.slice(-4)}` : undefined,
    },
    resend: {
      connected: Boolean(user.resend?.apiKeyEncrypted),
      apiKeyHint: user.resend?.apiKeyHint ? `re_••••${user.resend.apiKeyHint}` : undefined,
      from: user.resend?.from ?? undefined,
    },
  };
}
