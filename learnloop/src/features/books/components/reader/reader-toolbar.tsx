"use client";

import Link from "next/link";
import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon,
  MinusIcon,
  PlusIcon,
  ShrinkIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { READING_MODE_ORDER, READING_MODES } from "../../lib/reading-modes";
import type { ReadingMode } from "../../types";

type ReaderToolbarProps = {
  bookId: string;
  title: string;
  page: number;
  totalPages: number;
  sectionLabel: string;
  mode: ReadingMode;
  zoom: number;
  isFullscreen: boolean;
  onPageChange: (page: number) => void;
  onModeChange: (mode: ReadingMode) => void;
  onZoom: (delta: number) => void;
  onResetZoom: () => void;
  onToggleFullscreen: () => void;
};

const iconButton =
  "flex size-8 items-center justify-center rounded-md opacity-80 transition hover:bg-black/10 hover:opacity-100 disabled:opacity-30 dark:hover:bg-white/10";

export function ReaderToolbar(props: ReaderToolbarProps) {
  const { page, totalPages, mode, zoom } = props;

  function handlePageInput(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(new FormData(event.currentTarget).get("page"));
    if (Number.isFinite(value)) props.onPageChange(value);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-b px-3 py-2 backdrop-blur",
        READING_MODES[mode].bar,
      )}
    >
      <Link href={`/books/${props.bookId}`} className={iconButton} aria-label="Back to the book">
        <ArrowLeftIcon className="size-4" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="truncate text-sm font-semibold">{props.title}</span>
        <span className="text-xs opacity-70">{props.sectionLabel}</span>
      </div>

      <div className="flex items-center gap-1">
        <button className={iconButton} onClick={() => props.onPageChange(page - 1)} disabled={page <= 1} aria-label="Previous page">
          <ChevronLeftIcon className="size-4" />
        </button>
        <form onSubmit={handlePageInput} className="flex items-center gap-1 text-sm tabular-nums">
          <input
            key={page}
            name="page"
            type="number"
            min={1}
            max={totalPages}
            defaultValue={page}
            className="w-14 rounded-md border border-current/20 bg-transparent px-1.5 py-0.5 text-center"
            aria-label="Page number"
          />
          <span className="opacity-70">/ {totalPages}</span>
        </form>
        <button className={iconButton} onClick={() => props.onPageChange(page + 1)} disabled={page >= totalPages} aria-label="Next page">
          <ChevronRightIcon className="size-4" />
        </button>
      </div>

      <div className="flex items-center gap-1" role="radiogroup" aria-label="Reading mode">
        {READING_MODE_ORDER.map((value) => (
          <button
            key={value}
            role="radio"
            aria-checked={mode === value}
            onClick={() => props.onModeChange(value)}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-medium opacity-70 transition hover:opacity-100",
              mode === value && "bg-current/15 opacity-100 ring-1 ring-current/30",
            )}
          >
            {READING_MODES[value].label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1">
        <button className={iconButton} onClick={() => props.onZoom(-0.1)} aria-label="Zoom out">
          <MinusIcon className="size-4" />
        </button>
        <button className="w-12 text-xs tabular-nums opacity-80 hover:opacity-100" onClick={props.onResetZoom} aria-label="Reset zoom">
          {Math.round(zoom * 100)}%
        </button>
        <button className={iconButton} onClick={() => props.onZoom(0.1)} aria-label="Zoom in">
          <PlusIcon className="size-4" />
        </button>
        <button
          className={iconButton}
          onClick={props.onToggleFullscreen}
          aria-label={props.isFullscreen ? "Exit full screen" : "Full screen"}
        >
          {props.isFullscreen ? <ShrinkIcon className="size-4" /> : <ExpandIcon className="size-4" />}
        </button>
      </div>
    </header>
  );
}
