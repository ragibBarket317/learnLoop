import "server-only";

import type { UpdateProfileInput } from "@/features/settings/schemas";
import { badRequest, conflict } from "../http/app-error";
import { User, type UserDocument } from "../models/user.model";

function assertValidTimeZone(timeZone: string) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
  } catch {
    throw badRequest("Pick a valid timezone.");
  }
}

export async function updateProfile(user: UserDocument, input: UpdateProfileInput) {
  if (input.email && input.email !== user.email) {
    const taken = await User.exists({ email: input.email, _id: { $ne: user._id } });
    if (taken) throw conflict("Another account already uses this email.");
    user.email = input.email;
  }

  if (input.timezone) {
    assertValidTimeZone(input.timezone);
    user.timezone = input.timezone;
  }

  if (input.name) user.name = input.name;
  if (input.dailyGoal) user.dailyGoal = input.dailyGoal;

  if (input.notifications) {
    Object.assign(user.notifications, input.notifications);
  }

  await user.save();
  return user;
}
