import "server-only";

import type { LoginInput, SignupInput } from "@/features/auth/schemas";
import { getEnv } from "../config/env";
import { createResetToken, hashPassword, hashToken, verifyPassword } from "../auth/password";
import { createTokenPair, verifyRefreshToken, signAccessToken } from "../auth/tokens";
import { sendEmail } from "../email/send-email";
import { passwordResetEmail } from "../email/templates";
import { badRequest, conflict, unauthorized } from "../http/app-error";
import { User, type UserDocument } from "../models/user.model";

const RESET_LINK_MINUTES = 30;

function createTokensFor(user: UserDocument) {
  return createTokenPair({ userId: user.id, tokenVersion: user.tokenVersion });
}

function isValidTimeZone(timeZone: string) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

export async function signup(input: SignupInput) {
  const existing = await User.exists({ email: input.email });
  if (existing) throw conflict("এই ইমেইল দিয়ে আগেই একটা অ্যাকাউন্ট আছে। লগ ইন করে দেখো তো?");

  const timezone =
    input.timezone && isValidTimeZone(input.timezone) ? input.timezone : "Asia/Dhaka";

  const user = await User.create({
    name: input.name,
    email: input.email,
    passwordHash: await hashPassword(input.password),
    timezone,
  });

  return { user, tokens: await createTokensFor(user) };
}

export async function login(input: LoginInput) {
  const user = await User.findOne({ email: input.email });
  const isValid = user ? await verifyPassword(input.password, user.passwordHash) : false;

  if (!user || !isValid) throw unauthorized("ইমেইল বা পাসওয়ার্ড মিলছে না 🤔 আবার দেখো।");

  return { user, tokens: await createTokensFor(user) };
}

export async function refreshAccessToken(refreshToken: string | undefined) {
  if (!refreshToken) throw unauthorized();

  const payload = await verifyRefreshToken(refreshToken);
  if (!payload) throw unauthorized();

  const user = await User.findById(payload.userId);
  if (!user || user.tokenVersion !== payload.tokenVersion) throw unauthorized();

  return signAccessToken(payload);
}

/** Makes every existing token invalid, so all devices are logged out. */
export async function logoutEverywhere(user: UserDocument) {
  user.tokenVersion += 1;
  await user.save();
}

export async function changePassword(user: UserDocument, currentPassword: string, newPassword: string) {
  const isValid = await verifyPassword(currentPassword, user.passwordHash);
  if (!isValid) throw badRequest("এখনকার পাসওয়ার্ডটা ভুল হয়েছে।");

  user.passwordHash = await hashPassword(newPassword);
  user.tokenVersion += 1;
  await user.save();

  return createTokensFor(user);
}

export async function requestPasswordReset(email: string) {
  const user = await User.findOne({ email });

  // Answer the same way whether or not the email exists, so accounts can't be guessed.
  if (!user) return;

  const { token, tokenHash } = createResetToken();
  user.passwordReset = {
    tokenHash,
    expiresAt: new Date(Date.now() + RESET_LINK_MINUTES * 60 * 1000),
  };
  await user.save();

  const resetUrl = `${getEnv().APP_URL}/reset-password?token=${token}`;
  await sendEmail(user, passwordResetEmail(user.name, resetUrl));
}

export async function resetPassword(token: string, newPassword: string) {
  const user = await User.findOne({
    "passwordReset.tokenHash": hashToken(token),
    "passwordReset.expiresAt": { $gt: new Date() },
  });

  if (!user) throw badRequest("এই রিসেট লিংকের মেয়াদ শেষ ⌛ নতুন একটা চাও।");

  user.passwordHash = await hashPassword(newPassword);
  user.passwordReset = { tokenHash: null, expiresAt: null };
  user.tokenVersion += 1;
  await user.save();
}
