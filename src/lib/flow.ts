"use client";

// Geführte Tageslektion: Einmal Länge wählen, dann führt die App von Schritt zu Schritt.
// Gespeichert nur für heute auf dem Gerät.

import { useSyncExternalStore } from "react";
import type { LessonMode } from "./learning";
import { dayKey } from "./progress";

const KEY = "querico.flow.v1";
type Flow = { date: string; mode: LessonMode } | null;
const listeners = new Set<() => void>();
let cache: Flow | undefined;

function read(): Flow {
  if (cache !== undefined) return cache;
  try {
    const f = JSON.parse(window.localStorage.getItem(KEY) || "null") as Flow;
    cache = f && f.date === dayKey() ? f : null;
  } catch {
    cache = null;
  }
  return cache;
}

function write(f: Flow) {
  cache = f;
  try {
    if (f) window.localStorage.setItem(KEY, JSON.stringify(f));
    else window.localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((l) => l());
}

export function useFlow() {
  const flow = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => null,
  );
  return {
    flow,
    start: (mode: LessonMode) => write({ date: dayKey(), mode }),
    stop: () => write(null),
  };
}
