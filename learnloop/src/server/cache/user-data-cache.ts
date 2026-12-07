import "server-only";

import { revalidateTag } from "next/cache";

import { connectDB } from "../db/connect";
import { User } from "../models/user.model";

// Every cached read of a user's data carries both tags. A change to one user clears
// that user's tag; the cron jobs touch every user, so they clear the shared one.
const ALL_USERS_TAG = "user-data";

export function userDataTags(userId: string) {
  return [ALL_USERS_TAG, `${ALL_USERS_TAG}:${userId}`];
}

/** Call after anything changes a user's data, so the next page load reads fresh data. */
export function clearUserDataCache(userId: string) {
  revalidateTag(`${ALL_USERS_TAG}:${userId}`, { expire: 0 });
}

export function clearAllUserDataCache() {
  revalidateTag(ALL_USERS_TAG, { expire: 0 });
}

/** Cached functions only get plain values, so they load the user again from the id. */
export async function loadUserForCache(userId: string) {
  await connectDB();
  const user = await User.findById(userId);
  if (!user) throw new Error(`User ${userId} not found while filling the cache.`);
  return user;
}
