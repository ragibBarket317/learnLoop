import { api } from "@/lib/api-client";

type UploadSignature = {
  uploadUrl: string;
  cloudName: string;
  apiKey: string;
  publicId: string;
  timestamp: number;
  signature: string;
};

export type UploadedFile = { publicId: string; originalName: string };

/** Cloudinary's free plan refuses image uploads (PDFs count as images) above 10 MB. */
export const FREE_PLAN_LIMIT_BYTES = 10 * 1024 * 1024;

function getUploadSignature() {
  return api<UploadSignature>("/uploads/signature", { method: "POST" });
}

function readUploadError(request: XMLHttpRequest) {
  let message = `Upload failed (${request.status}).`;
  try {
    message = JSON.parse(request.responseText).error?.message ?? message;
    if (message.includes("missing permissions")) {
      message =
        "your API key isn't allowed to upload. Give it a role with full access in Cloudinary → Settings → API Keys, then save the key again in LearnLoop Settings.";
    }
  } catch {
    // Not JSON: keep the default message.
  }
  return `Cloudinary: ${message}`;
}

/**
 * Sends a file straight from the browser to the user's Cloudinary account (our server never
 * holds the file), reporting progress from 0 to 100.
 */
export async function uploadToCloudinary(
  file: File,
  onProgress: (percent: number) => void,
): Promise<UploadedFile> {
  const signature = await getUploadSignature();

  const form = new FormData();
  form.append("file", file);
  form.append("api_key", signature.apiKey);
  form.append("timestamp", String(signature.timestamp));
  form.append("public_id", signature.publicId);
  form.append("signature", signature.signature);

  await new Promise<void>((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", signature.uploadUrl);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) return resolve();
      reject(new Error(readUploadError(request)));
    };
    request.onerror = () => reject(new Error("Upload failed. Check your connection and try again."));
    request.send(form);
  });

  return { publicId: signature.publicId, originalName: file.name };
}

export function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
