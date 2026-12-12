import { api } from "@/lib/api-client";
import type { AddBookFileInput, CreateBookInput, UpdateBookInput } from "./schemas";
import type { Book, SaveProgressResult } from "./types";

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
