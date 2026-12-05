import "server-only";

import { randomBytes } from "node:crypto";

import { hashToken } from "../auth/password";
import { User, type UserDocument } from "../models/user.model";

const TOKEN_PREFIX = "ll_mcp_";

/**
 * Creates a new personal token for Claude and replaces the old one.
 * The token is shown to the user once; only its hash is saved.
 */
export async function createMcpToken(user: UserDocument) {
  const token = TOKEN_PREFIX + randomBytes(24).toString("hex");

  user.mcpTokenHash = hashToken(token);
  await user.save();

  return token;
}

export async function revokeMcpToken(user: UserDocument) {
  user.mcpTokenHash = null;
  await user.save();
}

export async function findUserByMcpToken(token: string) {
  if (!token.startsWith(TOKEN_PREFIX)) return null;
  return User.findOne({ mcpTokenHash: hashToken(token) });
}
