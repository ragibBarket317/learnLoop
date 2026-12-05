import { jwtVerify, SignJWT } from "jose";

export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;
export const REFRESH_TOKEN_TTL_SECONDS = 30 * 24 * 60 * 60;

export type TokenPayload = {
  userId: string;
  tokenVersion: number;
};

function getSecret(name: "JWT_ACCESS_SECRET" | "JWT_REFRESH_SECRET") {
  const secret = process.env[name];
  if (!secret) throw new Error(`${name} is missing`);
  return new TextEncoder().encode(secret);
}

async function signToken(payload: TokenPayload, secretName: "JWT_ACCESS_SECRET" | "JWT_REFRESH_SECRET", ttlSeconds: number) {
  return new SignJWT({ tokenVersion: payload.tokenVersion })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.userId)
    .setIssuedAt()
    .setExpirationTime(`${ttlSeconds}s`)
    .sign(getSecret(secretName));
}

async function verifyToken(token: string, secretName: "JWT_ACCESS_SECRET" | "JWT_REFRESH_SECRET") {
  try {
    const { payload } = await jwtVerify(token, getSecret(secretName));
    if (!payload.sub) return null;

    return {
      userId: payload.sub,
      tokenVersion: Number(payload.tokenVersion ?? 0),
    } satisfies TokenPayload;
  } catch {
    return null;
  }
}

export function signAccessToken(payload: TokenPayload) {
  return signToken(payload, "JWT_ACCESS_SECRET", ACCESS_TOKEN_TTL_SECONDS);
}

export function signRefreshToken(payload: TokenPayload) {
  return signToken(payload, "JWT_REFRESH_SECRET", REFRESH_TOKEN_TTL_SECONDS);
}

export function verifyAccessToken(token: string) {
  return verifyToken(token, "JWT_ACCESS_SECRET");
}

export function verifyRefreshToken(token: string) {
  return verifyToken(token, "JWT_REFRESH_SECRET");
}

export async function createTokenPair(payload: TokenPayload) {
  const [accessToken, refreshToken] = await Promise.all([
    signAccessToken(payload),
    signRefreshToken(payload),
  ]);

  return { accessToken, refreshToken };
}
