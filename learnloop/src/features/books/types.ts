/** "finished" is set on its own when the last page is reached. */
export type BookStatus = "reading" | "paused" | "finished";

/** One uploaded PDF. A book can be several PDFs read one after another (for example translated parts). */
export type BookFile = {
  id: string;
  publicId: string;
  version: number;
  cloudName: string;
  pages: number;
  /** The book page this file starts at, counting from 1. */
  startPage: number;
  originalName: string;
  bytes: number;
};

export type Book = {
  id: string;
  title: string;
  author?: string;
  status: BookStatus;
  totalPages: number;
  /** Pages per section: the book is read in sections of this many pages. Default 10. */
  pagesPerSection: number;
  /** The page the reader opens at. */
  currentPage: number;
  /** The furthest page ever opened. Sections before it count as read. */
  furthestPage: number;
  files: BookFile[];
  lastReadAt?: string;
  finishedAt?: string;
  createdAt: string;
};

export type BookSection = {
  number: number;
  startPage: number;
  endPage: number;
  done: boolean;
};

export type ReadingMode = "light" | "sepia" | "dark" | "night";

export type SaveProgressResult = {
  book: Book;
  /** Section numbers finished by this page turn. */
  completedSections: number[];
  bookFinished: boolean;
};

export type UploadSignature = {
  uploadUrl: string;
  cloudName: string;
  apiKey: string;
  publicId: string;
  timestamp: number;
  signature: string;
};
