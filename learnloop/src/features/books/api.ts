import { api } from "@/lib/api-client";
import type { AddBookFileInput, CreateBookInput, UpdateBookInput } from "./schemas";
import type { Book, SaveProgressResult, UploadSignature } from "./types";

export function createBook(input: CreateBookInput) {
  return api<{ book: Book }>("/books", { method: "POST", body: input });
}

export function addBookFile(bookId: string, input: AddBookFileInput) {
  return api<{ book: Book }>(`/books/${bookId}/files`, { method: "POST", body: input });
}

export function updateBook(bookId: string, input: UpdateBookInput) {
  return api<{ book: Book }>(`/books/${bookId}`, { method: "PATCH", body: input });
}

/** Deletes the PDFs on Cloudinary too, unless `keepFiles` is set. */
export function deleteBook(bookId: string, keepFiles = false) {
  return api(`/books/${bookId}${keepFiles ? "?keepFiles=true" : ""}`, { method: "DELETE" });
}

export function saveReadingProgress(bookId: string, page: number) {
  return api<SaveProgressResult>(`/books/${bookId}/progress`, { method: "PATCH", body: { page } });
}

export function getUploadSignature() {
  return api<UploadSignature>("/books/upload-signature", { method: "POST" });
}

type UploadedFile = { publicId: string; originalName: string };

/**
 * Sends a PDF straight from the browser to Cloudinary (our server never holds the file),
 * reporting progress from 0 to 100.
 */
export async function uploadPdf(file: File, onProgress: (percent: number) => void): Promise<UploadedFile> {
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
      reject(new Error(`Cloudinary: ${message}`));
    };
    request.onerror = () => reject(new Error("Upload failed. Check your connection and try again."));
    request.send(form);
  });

  return { publicId: signature.publicId, originalName: file.name };
}
