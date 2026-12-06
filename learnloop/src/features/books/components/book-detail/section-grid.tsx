import Link from "next/link";
import { CheckIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { getSectionNumber, getSections } from "../../lib/book-pages";
import type { Book } from "../../types";

/** Every section as a tile: done, the one you're in, or still ahead. Click to open at its first page. */
export function SectionGrid({ book }: { book: Book }) {
  const sections = getSections(book);
  const currentSection = getSectionNumber(book, book.currentPage);

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">Sections</h2>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {sections.map((section) => {
          const isCurrent = section.number === currentSection && book.status !== "finished";
          return (
            <li key={section.number}>
              <Link
                href={`/books/${book.id}/read?page=${section.startPage}`}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2.5 text-sm transition-colors hover:border-primary/50",
                  section.done && "border-success/30 bg-success/8",
                  isCurrent && "border-primary ring-1 ring-primary/30",
                )}
              >
                <span className="flex flex-col">
                  <span className="font-medium">Section {section.number}</span>
                  <span className="text-xs text-muted-foreground">
                    Pages {section.startPage}–{section.endPage}
                  </span>
                </span>
                {section.done && <CheckIcon className="size-4 shrink-0 text-success" />}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
