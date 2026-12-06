"use client";

import { useEffect, useState } from "react";

import { ZOOM } from "../lib/reading-modes";
import type { ReadingMode } from "../types";

const STORAGE_KEY = "learnloop:reader";

type ReaderSettings = { mode: ReadingMode; zoom: number };

const DEFAULTS: ReaderSettings = { mode: "sepia", zoom: ZOOM.default };

function readSaved(): ReaderSettings {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved && typeof saved.zoom === "number" && typeof saved.mode === "string") return saved;
  } catch {
    // Storage blocked or broken: use the defaults.
  }
  return DEFAULTS;
}

/** Reading mode and zoom, remembered on this device. */
export function useReaderSettings() {
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // localStorage only exists in the browser, so it is read after the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(readSaved());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Not saved: the settings still apply for this visit.
    }
  }, [settings, loaded]);

  function setMode(mode: ReadingMode) {
    setSettings((current) => ({ ...current, mode }));
  }

  function changeZoom(delta: number) {
    setSettings((current) => {
      const zoom = Math.round((current.zoom + delta) * 10) / 10;
      return { ...current, zoom: Math.min(ZOOM.max, Math.max(ZOOM.min, zoom)) };
    });
  }

  function resetZoom() {
    setSettings((current) => ({ ...current, zoom: ZOOM.default }));
  }

  return { ...settings, setMode, changeZoom, resetZoom };
}
