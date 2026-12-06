import "server-only";

import { createHash, randomUUID } from "node:crypto";

import type { CloudinaryCredentialsInput } from "@/features/settings/schemas";
import { decryptSecret, encryptSecret } from "../crypto/secret-box";
import { badRequest } from "../http/app-error";
import type { UserDocument } from "../models/user.model";

type Credentials = { cloudName: string; apiKey: string; apiSecret: string };

const API_BASE = "https://api.cloudinary.com/v1_1";

/** Every book file of a user lives under this folder, so one user can't claim another's upload. */
export function getUserFolder(user: UserDocument) {
  return `learnloop/${user.id}`;
}

function getCredentials(user: UserDocument): Credentials {
  const { cloudName, apiKey, apiSecretEncrypted } = user.cloudinary ?? {};
  if (!cloudName || !apiKey || !apiSecretEncrypted) {
    throw badRequest("Connect your Cloudinary account in Settings first.");
  }

  const apiSecret = decryptSecret(apiSecretEncrypted);
  if (!apiSecret) throw badRequest("Your Cloudinary secret can't be read. Save it again in Settings.");

  return { cloudName, apiKey, apiSecret };
}

function authHeader({ apiKey, apiSecret }: Credentials) {
  return `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`;
}

/** Cloudinary signs requests with SHA-1 of the sorted parameters followed by the secret. */
function sign(params: Record<string, string | number>, apiSecret: string) {
  const toSign = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return createHash("sha1").update(toSign + apiSecret).digest("hex");
}

async function readCloudinaryError(response: Response) {
  const data = await response.json().catch(() => null);
  const message = (data?.error?.message as string | undefined) ?? `Cloudinary answered ${response.status}.`;

  if (message.includes("missing permissions")) {
    return "Your Cloudinary API key isn't allowed to do this. Give it a role with full access in Cloudinary → Settings → API Keys, then save the key here again.";
  }
  return message;
}

async function ping(credentials: Credentials) {
  const response = await fetch(`${API_BASE}/${credentials.cloudName}/ping`, {
    headers: { Authorization: authHeader(credentials) },
    cache: "no-store",
  });

  if (response.status === 401 || response.status === 403) {
    throw badRequest("Cloudinary didn't accept this API key and secret.");
  }
  if (response.status === 404) throw badRequest("No Cloudinary account with this cloud name.");
  if (!response.ok) throw badRequest(await readCloudinaryError(response));
}

/** Checks the keys with Cloudinary, then saves them. The secret is stored encrypted. */
export async function saveCloudinaryCredentials(user: UserDocument, input: CloudinaryCredentialsInput) {
  await ping(input);

  user.cloudinary = {
    cloudName: input.cloudName,
    apiKey: input.apiKey,
    apiSecretEncrypted: encryptSecret(input.apiSecret),
  };
  await user.save();
}

export async function removeCloudinaryCredentials(user: UserDocument) {
  user.cloudinary = { cloudName: null, apiKey: null, apiSecretEncrypted: null };
  await user.save();
}

export async function testCloudinaryConnection(user: UserDocument) {
  await ping(getCredentials(user));
}

/** What the browser needs to upload one PDF straight to Cloudinary. */
export function createUploadSignature(user: UserDocument) {
  const credentials = getCredentials(user);
  const timestamp = Math.floor(Date.now() / 1000);
  const publicId = `${getUserFolder(user)}/${randomUUID()}`;
  const signature = sign({ public_id: publicId, timestamp }, credentials.apiSecret);

  return {
    uploadUrl: `${API_BASE}/${credentials.cloudName}/image/upload`,
    cloudName: credentials.cloudName,
    apiKey: credentials.apiKey,
    publicId,
    timestamp,
    signature,
  };
}

export type UploadedPdf = {
  publicId: string;
  version: number;
  pages: number;
  bytes: number;
  format: string;
  cloudName: string;
};

/** Reads the uploaded file back from Cloudinary, so page counts can't be faked by the browser. */
export async function getUploadedPdf(user: UserDocument, publicId: string): Promise<UploadedPdf> {
  if (!publicId.startsWith(`${getUserFolder(user)}/`)) throw badRequest("This file isn't yours.");

  const credentials = getCredentials(user);
  const url = `${API_BASE}/${credentials.cloudName}/resources/image/upload/${publicId}?pages=true`;
  const response = await fetch(url, {
    headers: { Authorization: authHeader(credentials) },
    cache: "no-store",
  });

  if (response.status === 404) throw badRequest("The upload wasn't found on Cloudinary. Try again.");
  if (!response.ok) throw badRequest(await readCloudinaryError(response));

  const data = (await response.json()) as {
    public_id: string;
    version: number;
    pages?: number;
    bytes: number;
    format: string;
  };

  if (data.format !== "pdf") throw badRequest("Only PDF files can be added as books.");

  return {
    publicId: data.public_id,
    version: data.version,
    pages: Math.max(1, data.pages ?? 1),
    bytes: data.bytes,
    format: data.format,
    cloudName: credentials.cloudName,
  };
}

/** The Admin API deletes at most this many files per request. */
const DELETE_BATCH_SIZE = 100;

/**
 * Deletes PDFs from Cloudinary, with the page images made from them, and clears them from
 * Cloudinary's CDN cache. Throws when Cloudinary refuses, so a book is never deleted here while
 * its files stay behind there. Files that are already gone count as deleted.
 */
export async function deleteUploadedPdfs(user: UserDocument, publicIds: string[]) {
  if (publicIds.length === 0) return;

  const credentials = getCredentials(user);

  for (let index = 0; index < publicIds.length; index += DELETE_BATCH_SIZE) {
    const batch = publicIds.slice(index, index + DELETE_BATCH_SIZE);
    const query = [...batch.map((id) => `public_ids[]=${encodeURIComponent(id)}`), "invalidate=true"].join("&");

    let response: Response;
    try {
      response = await fetch(`${API_BASE}/${credentials.cloudName}/resources/image/upload?${query}`, {
        method: "DELETE",
        headers: { Authorization: authHeader(credentials) },
        cache: "no-store",
      });
    } catch {
      throw badRequest("Couldn't reach Cloudinary to delete the PDF. Check your connection and try again.");
    }

    if (!response.ok) {
      throw badRequest(`Cloudinary didn't delete the PDF. ${await readCloudinaryError(response)}`);
    }

    const data = (await response.json().catch(() => ({}))) as { deleted?: Record<string, string> };
    const notDeleted = batch.filter((id) => !["deleted", "not_found"].includes(data.deleted?.[id] ?? ""));
    if (notDeleted.length > 0) {
      throw badRequest(`Cloudinary didn't delete ${notDeleted.length} of the PDF files. Try again.`);
    }
  }
}
