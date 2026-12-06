import "server-only";

import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

import { getEnv } from "../config/env";

const ALGORITHM = "aes-256-gcm";

function getKey() {
  const env = getEnv();
  const base = env.CREDENTIALS_SECRET ?? `credentials:${env.JWT_REFRESH_SECRET}`;
  return createHash("sha256").update(base).digest();
}

/** Encrypts a secret for storage: "iv.tag.data", all base64url. */
export function encryptSecret(plainText: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, getKey(), iv);
  const data = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return [iv, tag, data].map((part) => part.toString("base64url")).join(".");
}

/** Returns null when the value can't be read, for example after the key changed. */
export function decryptSecret(stored: string) {
  try {
    const [iv, tag, data] = stored.split(".").map((part) => Buffer.from(part, "base64url"));
    const decipher = createDecipheriv(ALGORITHM, getKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}
