import type { Book, BookFile, BookSection } from "../types";

/** The book split into sections of `pagesPerSection` pages: 1–10, 11–20, ... */
export function getSections(book: Book): BookSection[] {
  const size = book.pagesPerSection;
  const count = Math.ceil(book.totalPages / size);

  return Array.from({ length: count }, (_, index) => {
    const startPage = index * size + 1;
    const endPage = Math.min(startPage + size - 1, book.totalPages);
    return { number: index + 1, startPage, endPage, done: isSectionDone(book, endPage) };
  });
}

/** A section is read once a later page was opened, or the last page of the book was reached. */
export function isSectionDone(book: Pick<Book, "furthestPage" | "totalPages">, endPage: number) {
  return book.furthestPage > endPage || (endPage === book.totalPages && book.furthestPage >= endPage);
}

export function getSectionNumber(book: Book, page: number) {
  return Math.ceil(page / book.pagesPerSection);
}

export function getBookProgress(book: Book) {
  const sections = getSections(book);
  const sectionsDone = sections.filter((section) => section.done).length;
  const pagesRead = book.status === "finished" ? book.totalPages : Math.max(0, book.furthestPage - 1);

  return {
    sectionsDone,
    sectionsTotal: sections.length,
    pagesRead,
    percent: book.totalPages === 0 ? 0 : Math.round((pagesRead / book.totalPages) * 100),
  };
}

/** Which uploaded file holds a book page, and the page number inside that file. */
export function locatePage(book: Book, page: number): { file: BookFile; filePage: number } | null {
  const file = book.files.find((item) => page >= item.startPage && page < item.startPage + item.pages);
  return file ? { file, filePage: page - file.startPage + 1 } : null;
}

/** Widths the reader asks Cloudinary for, so the same page images are reused from its cache. */
export const PAGE_WIDTHS = [800, 1200, 1600, 2000] as const;

export function pickPageWidth(cssWidth: number, pixelRatio: number) {
  const wanted = cssWidth * pixelRatio;
  return PAGE_WIDTHS.find((width) => width >= wanted) ?? PAGE_WIDTHS[PAGE_WIDTHS.length - 1];
}

/** Cloudinary turns one page of the PDF into an image: no PDF library needed in the browser. */
export function getPageImageUrl(file: BookFile, filePage: number, width: number) {
  const transform = `pg_${filePage},w_${width},c_limit,q_auto,f_auto`;
  return `https://res.cloudinary.com/${file.cloudName}/image/upload/${transform}/v${file.version}/${file.publicId}.jpg`;
}

export function getOriginalPdfUrl(file: BookFile) {
  return `https://res.cloudinary.com/${file.cloudName}/image/upload/v${file.version}/${file.publicId}.pdf`;
}
