import "server-only";

import type { AddBookFileInput, CreateBookInput, UpdateBookInput } from "@/features/books/schemas";
import { isSectionDone } from "@/features/books/lib/book-pages";
import type { BookStatus } from "@/features/books/types";
import { badRequest } from "../http/app-error";
import { toBookDto } from "../mappers/book.mapper";
import { getUserToday } from "../mappers/user.mapper";
import { Book } from "../models/book.model";
import { DailyActivity } from "../models/daily-activity.model";
import type { UserDocument } from "../models/user.model";
import { deleteUploadedFiles, getUploadedPdf } from "./cloudinary.service";
import { findOwned } from "./ownership";

export async function listBooks(user: UserDocument, status?: BookStatus) {
  const filter = status ? { userId: user._id, status } : { userId: user._id };
  const books = await Book.find(filter).sort({ lastReadAt: -1, createdAt: -1 });
  return books.map(toBookDto);
}

export async function getBook(user: UserDocument, bookId: string) {
  const book = await findOwned(Book, bookId, user._id, "Book");
  return toBookDto(book);
}

async function assertNotUsed(user: UserDocument, publicId: string) {
  const used = await Book.exists({ userId: user._id, "files.publicId": publicId });
  if (used) throw badRequest("এই ফাইলটা আগেই একটা বইয়ে আছে।");
}

/** Creates a book from a PDF the browser already uploaded to Cloudinary. */
export async function createBook(user: UserDocument, input: CreateBookInput) {
  await assertNotUsed(user, input.publicId);
  const pdf = await getUploadedPdf(user, input.publicId);

  const book = await Book.create({
    userId: user._id,
    title: input.title,
    author: input.author || null,
    totalPages: pdf.pages,
    pagesPerSection: input.pagesPerSection,
    files: [{ ...pdf, startPage: 1, originalName: input.originalName }],
  });

  return toBookDto(book);
}

/** Adds another PDF to the end of the book, for example the next translated part. */
export async function addBookFile(user: UserDocument, bookId: string, input: AddBookFileInput) {
  const book = await findOwned(Book, bookId, user._id, "Book");
  await assertNotUsed(user, input.publicId);
  const pdf = await getUploadedPdf(user, input.publicId);

  book.files.push({ ...pdf, startPage: book.totalPages + 1, originalName: input.originalName });
  book.totalPages += pdf.pages;
  if (book.status === "finished") {
    book.status = "reading";
    book.finishedAt = null;
  }

  await book.save();
  return toBookDto(book);
}

export async function updateBook(user: UserDocument, bookId: string, input: UpdateBookInput) {
  const book = await findOwned(Book, bookId, user._id, "Book");

  if (input.title !== undefined) book.title = input.title;
  if (input.author !== undefined) book.author = input.author || null;
  if (input.pagesPerSection !== undefined) book.pagesPerSection = input.pagesPerSection;
  if (input.status !== undefined) {
    book.status = input.status;
    book.finishedAt = input.status === "finished" ? (book.finishedAt ?? new Date()) : null;
  }

  await book.save();
  return toBookDto(book);
}

/**
 * Deletes the book and its PDFs on Cloudinary. If Cloudinary refuses, nothing is deleted and the
 * error says why. `keepFiles` deletes the book here only, for when Cloudinary can't be used.
 */
export async function deleteBook(user: UserDocument, bookId: string, options: { keepFiles?: boolean } = {}) {
  const book = await findOwned(Book, bookId, user._id, "Book");

  if (!options.keepFiles) {
    await deleteUploadedFiles(
      user,
      book.files.map((file) => file.publicId),
    );
  }

  await book.deleteOne();
}

/**
 * Saves the page the reader is on. Pages past the furthest page so far count as read today,
 * and sections that are now behind the reader are reported as finished.
 */
export async function saveReadingProgress(user: UserDocument, bookId: string, page: number) {
  const book = await findOwned(Book, bookId, user._id, "Book");
  const target = Math.min(Math.max(1, page), book.totalPages);
  const before = book.furthestPage;

  book.currentPage = target;
  book.lastReadAt = new Date();

  const completedSections: number[] = [];
  let bookFinished = false;

  if (target > before) {
    book.furthestPage = target;
    const sectionCount = Math.ceil(book.totalPages / book.pagesPerSection);

    for (let number = 1; number <= sectionCount; number++) {
      const endPage = Math.min(number * book.pagesPerSection, book.totalPages);
      const was = isSectionDone({ furthestPage: before, totalPages: book.totalPages }, endPage);
      if (!was && isSectionDone(book, endPage)) completedSections.push(number);
    }

    if (target === book.totalPages && book.status !== "finished") {
      book.status = "finished";
      book.finishedAt = new Date();
      bookFinished = true;
    }

    await DailyActivity.updateOne(
      { userId: user._id, date: getUserToday(user) },
      { $inc: { pagesRead: target - before } },
      { upsert: true },
    );
  }

  if (book.status === "paused") book.status = "reading";

  await book.save();
  return { book: toBookDto(book), completedSections, bookFinished };
}
