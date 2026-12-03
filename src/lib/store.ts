"use client";

// Speicher für den Lernstand auf dem Gerät (localStorage).
// Tipp für das iPhone: Die App über „Zum Home-Bildschirm“ installieren –
// dann bleibt der Speicher dauerhaft erhalten.

import { useCallback, useSyncExternalStore } from "react";
import { emptyProgress, parseProgress, type Progress } from "./progress";

const KEY = "querico.progress.v1";
const listeners = new Set<() => void>();
let cache: Progress | null = null;
const SERVER = emptyProgress();

function read(): Progress {
  if (cache) return cache;
  try {
    cache = parseProgress(window.localStorage.getItem(KEY));
  } catch {
    cache = emptyProgress();
  }
  return cache;
}

function write(p: Progress) {
  cache = p;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Speicher voll oder gesperrt: Stand bleibt für diese Sitzung erhalten
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

const hydrated = { current: false };
function subscribeHydrated(l: () => void) {
  const id = setTimeout(() => {
    hydrated.current = true;
    l();
  });
  return () => clearTimeout(id);
}

/** Lernstand lesen und ändern. `ready` ist false, solange der Stand noch nicht vom Gerät geladen ist. */
export function useProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => SERVER);
  const ready = useSyncExternalStore(subscribeHydrated, () => hydrated.current, () => false);
  const update = useCallback((fn: (p: Progress) => Progress) => write(fn(read())), []);
  return { progress, update, ready };
}

export function exportProgress() {
  return JSON.stringify(read(), null, 2);
}

export function importProgress(json: string): boolean {
  const p = parseProgress(json);
  if (p === null) return false;
  try {
    const d = JSON.parse(json);
    if (!d || d.v !== 1) return false;
  } catch {
    return false;
  }
  write(p);
  return true;
}
