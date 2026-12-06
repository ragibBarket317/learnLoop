"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LoaderCircleIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { useReaderSettings } from "../../hooks/use-reader-settings";
import { useReadingProgress } from "../../hooks/use-reading-progress";
import { getPageImageUrl, getSectionNumber, locatePage, pickPageWidth } from "../../lib/book-pages";
import { BASE_PAGE_WIDTH, READING_MODES } from "../../lib/reading-modes";
import type { Book } from "../../types";
import { ReaderToolbar } from "./reader-toolbar";

type BookReaderProps = {
  book: Book;
  initialPage: number;
};

function clampPage(page: number, totalPages: number) {
  return Math.min(Math.max(1, Math.round(page)), totalPages);
}

/**
 * Shows one page at a time as an image that Cloudinary renders from the PDF.
 * Arrow keys or the side buttons turn pages; the page is saved as you go.
 */
export function BookReader({ book, initialPage }: BookReaderProps) {
  const [page, setPage] = useState(() => clampPage(initialPage, book.totalPages));
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState(BASE_PAGE_WIDTH);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { mode, zoom, setMode, changeZoom, resetZoom } = useReaderSettings();

  useReadingProgress(book.id, page);

  const pageWidth = Math.round(Math.min(containerWidth - 24, BASE_PAGE_WIDTH) * zoom);
  const pixelRatio = typeof window === "undefined" ? 1 : window.devicePixelRatio || 1;
  const imageWidth = pickPageWidth(pageWidth, pixelRatio);

  const srcFor = useCallback(
    (target: number) => {
      const located = locatePage(book, target);
      return located ? getPageImageUrl(located.file, located.filePage, imageWidth) : null;
    },
    [book, imageWidth],
  );

  const src = srcFor(page);
  const isLoading = src !== null && src !== loadedSrc && src !== failedSrc;

  const goTo = useCallback(
    (target: number) => setPage(clampPage(target, book.totalPages)),
    [book.totalPages],
  );

  // Keep the page in the address bar, so a refresh or a shared link opens the same page.
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(page));
    window.history.replaceState(null, "", url);
    window.scrollTo({ top: 0 });
  }, [page]);

  // Load the next page in the background so turning the page is instant.
  useEffect(() => {
    const next = page < book.totalPages ? srcFor(page + 1) : null;
    if (next) new Image().src = next;
  }, [page, book.totalPages, srcFor]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => setContainerWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement) return;
      if (event.key === "ArrowRight" || event.key === "PageDown") goTo(page + 1);
      if (event.key === "ArrowLeft" || event.key === "PageUp") goTo(page - 1);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [page, goTo]);

  useEffect(() => {
    const update = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen().catch(() => {});
  }

  const sectionNumber = getSectionNumber(book, page);
  const sectionStart = (sectionNumber - 1) * book.pagesPerSection + 1;
  const sectionEnd = Math.min(sectionStart + book.pagesPerSection - 1, book.totalPages);
  const modeStyle = READING_MODES[mode];

  return (
    <div className={cn("flex min-h-dvh flex-col transition-colors", modeStyle.surface)}>
      <ReaderToolbar
        bookId={book.id}
        title={book.title}
        page={page}
        totalPages={book.totalPages}
        sectionLabel={`Section ${sectionNumber} · pages ${sectionStart}–${sectionEnd} · ${page - sectionStart + 1} of ${sectionEnd - sectionStart + 1}`}
        mode={mode}
        zoom={zoom}
        isFullscreen={isFullscreen}
        onPageChange={goTo}
        onModeChange={setMode}
        onZoom={changeZoom}
        onResetZoom={resetZoom}
        onToggleFullscreen={toggleFullscreen}
      />

      <div ref={containerRef} className="relative flex flex-1 justify-center overflow-x-auto px-3 py-6">
        <button
          className="fixed inset-y-0 left-0 z-0 w-[15vw] cursor-w-resize"
          onClick={() => goTo(page - 1)}
          aria-label="Previous page"
          tabIndex={-1}
        />
        <button
          className="fixed inset-y-0 right-0 z-0 w-[15vw] cursor-e-resize"
          onClick={() => goTo(page + 1)}
          aria-label="Next page"
          tabIndex={-1}
        />

        <div className="relative z-[1] shrink-0" style={{ width: pageWidth }}>
          {src && (
            // Cloudinary already sizes and compresses the page, so next/image would only add a hop.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={`Page ${page}`}
              width={pageWidth}
              className={cn("h-auto w-full rounded-sm shadow-lg transition-opacity", isLoading && "opacity-40")}
              style={modeStyle.pageStyle}
              onLoad={() => setLoadedSrc(src)}
              onError={() => setFailedSrc(src)}
            />
          )}
          {isLoading && (
            <LoaderCircleIcon className="absolute top-24 left-1/2 size-8 -translate-x-1/2 animate-spin opacity-60" />
          )}
          {src === failedSrc && (
            <p className="mt-6 rounded-lg bg-black/60 p-4 text-sm text-white">
              This page couldn&apos;t be loaded. Check your connection and try the page again.
            </p>
          )}
        </div>
      </div>

      <nav className={cn("sticky bottom-0 flex items-center justify-between border-t px-4 py-2 text-sm", modeStyle.bar)}>
        <button onClick={() => goTo(page - 1)} disabled={page <= 1} className="rounded-md px-3 py-1 hover:bg-current/10 disabled:opacity-30">
          ← Previous
        </button>
        <span className="text-xs opacity-70 tabular-nums">
          {Math.round((page / book.totalPages) * 100)}% of the book
        </span>
        <button
          onClick={() => goTo(page + 1)}
          disabled={page >= book.totalPages}
          className="rounded-md px-3 py-1 hover:bg-current/10 disabled:opacity-30"
        >
          Next →
        </button>
      </nav>
    </div>
  );
}
