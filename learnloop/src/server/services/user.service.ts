import "server-only";

import type { UpdateProfileInput } from "@/features/settings/schemas";
import { badRequest, conflict } from "../http/app-error";
import { User, type UserDocument } from "../models/user.model";

function assertValidTimeZone(timeZone: string) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
  } catch {
    throw badRequest("ঠিকঠাক একটা টাইমজোন বেছে নাও।");
  }
}

export async function updateProfile(user: UserDocument, input: UpdateProfileInput) {
  if (input.email && input.email !== user.email) {
    const taken = await User.exists({ email: input.email, _id: { $ne: user._id } });
    if (taken) throw conflict("এই ইমেইল অন্য একটা অ্যাকাউন্টে ব্যবহার হচ্ছে।");
    user.email = input.email;
  }

  if (input.timezone) {
    assertValidTimeZone(input.timezone);
    user.timezone = input.timezone;
  }

  if (input.name) user.name = input.name;
  if (input.dailyGoal) user.dailyGoal = input.dailyGoal;
  if (input.motivation !== undefined) user.motivation = input.motivation;
  if (input.teachingStyle !== undefined) user.teachingStyle = input.teachingStyle;

  if (input.notifications) {
    Object.assign(user.notifications, input.notifications);
  }

  await user.save();
  return user;
}
