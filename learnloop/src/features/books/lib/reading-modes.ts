import type { ReadingMode } from "../types";

type ModeStyle = {
  label: string;
  /** Background around the page. */
  surface: string;
  /** Toolbar colours. */
  bar: string;
  /** Applied to the page image so a white PDF page takes the mode's colours. */
  pageStyle: React.CSSProperties;
};

/**
 * Sepia multiplies the page onto a warm paper colour, so white turns cream and text stays dark.
 * Dark inverts the page and turns hues back, so colours look natural on a dark background.
 * Night is dark plus warm, dim light with less blue, for reading in bed.
 */
export const READING_MODES: Record<ReadingMode, ModeStyle> = {
  light: {
    label: "Light",
    surface: "bg-neutral-200",
    bar: "bg-white/95 text-neutral-900 border-neutral-300",
    pageStyle: { backgroundColor: "#ffffff" },
  },
  sepia: {
    label: "Sepia",
    surface: "bg-[#e9dfc8]",
    bar: "bg-[#f4ecd8]/95 text-[#5b4636] border-[#d9cbb0]",
    pageStyle: { backgroundColor: "#f4ecd8", mixBlendMode: "multiply" },
  },
  dark: {
    label: "Dark",
    surface: "bg-[#121212]",
    bar: "bg-[#1c1c1c]/95 text-neutral-200 border-neutral-800",
    pageStyle: { filter: "invert(0.88) hue-rotate(180deg)" },
  },
  night: {
    label: "Night",
    surface: "bg-[#0f0b08]",
    bar: "bg-[#1a140f]/95 text-[#d9c3a5] border-[#2a2018]",
    pageStyle: { filter: "invert(0.9) hue-rotate(180deg) sepia(0.55) brightness(0.8)" },
  },
};

export const READING_MODE_ORDER: ReadingMode[] = ["light", "sepia", "dark", "night"];

export const ZOOM = { min: 0.6, max: 2, step: 0.1, default: 1 } as const;

/** Widest the page gets at 100% zoom: about a comfortable line length for book text. */
export const BASE_PAGE_WIDTH = 820;
