"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";

import { celebrateLesson, celebrateMilestone } from "@/lib/celebrate";
import { saveReadingProgress } from "../api";

const SAVE_DELAY_MS = 800;

/**
 * Saves the page shortly after the reader stops turning pages, so flipping through
 * ten pages sends one request, not ten. Celebrates finished sections and books.
 */
export function useReadingProgress(bookId: string, page: number) {
  const lastSaved = useRef<number | null>(null);

  useEffect(() => {
    if (lastSaved.current === page) return;

    const timer = window.setTimeout(async () => {
      try {
        const result = await saveReadingProgress(bookId, page);
        lastSaved.current = page;

        if (result.bookFinished) {
          celebrateMilestone();
          toast.success("Book finished!", { description: `You read all ${result.book.totalPages} pages.` });
        } else if (result.completedSections.length > 0) {
          celebrateLesson();
          const last = result.completedSections[result.completedSections.length - 1];
          toast.success(`Section ${last} done`, { description: "Keep going, one section at a time." });
        }
      } catch {
        // Saving again on the next page turn is enough; no need to interrupt reading.
      }
    }, SAVE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [bookId, page]);
}
