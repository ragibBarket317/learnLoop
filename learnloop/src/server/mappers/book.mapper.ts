import "server-only";

import type { Book } from "@/features/books/types";
import type { BookDocument } from "../models/book.model";

export function toBookDto(book: BookDocument): Book {
  return {
    id: book.id,
    title: book.title,
    author: book.author ?? undefined,
    status: book.status,
    totalPages: book.totalPages,
    pagesPerSection: book.pagesPerSection,
    currentPage: book.currentPage,
    furthestPage: book.furthestPage,
    files: book.files.map((file) => ({
      id: file._id.toString(),
      publicId: file.publicId,
      version: file.version,
      cloudName: file.cloudName,
      pages: file.pages,
      startPage: file.startPage,
      originalName: file.originalName,
      bytes: file.bytes,
    })),
    lastReadAt: book.lastReadAt?.toISOString(),
    finishedAt: book.finishedAt?.toISOString(),
    createdAt: book.createdAt.toISOString(),
  };
}
