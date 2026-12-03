// Lernstand: reine Datenfunktionen (ohne Browser), damit sie testbar sind.
// Gespeichert wird vorerst auf dem Gerät (siehe store.ts). Beim Umzug zu Supabase
// bleibt diese Struktur gleich – nur der Speicherort ändert sich.

import { DEFAULT_INTERVALS, review, type SrsState } from "./srs.ts";
import type { SrsResult, Vocab } from "./types.ts";

export type Activity = "read" | "review" | "grammar" | "speak";

export interface SrsEntry {
  stage: number;
  due: string; // ISO
  lapses: number;
  last: string; // ISO
  first?: string; // ISO, erstes Lernen
}

export interface Progress {
  v: 1;
  read: Record<string, string>; // Artikel-Slug → Datum (YYYY-MM-DD)
  srs: Record<string, SrsEntry>; // Vokabel-ID → Wiederholungsstand
  added: Vocab[]; // eigene Wörter aus Lesetexten
  packs: Record<string, { pace: number; since: string }>;
  settings: { intervals: number[]; share: number };
  log: Record<string, Activity[]>; // Datum → erledigte Aktivitäten
}

export const emptyProgress = (): Progress => ({
  v: 1,
  read: {},
  srs: {},
  added: [],
  packs: {},
  settings: { intervals: [...DEFAULT_INTERVALS], share: 1 },
  log: {},
});

/** Lokales Datum als YYYY-MM-DD (nicht UTC – sonst springt der Tag um Mitternacht falsch). */
export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function logActivity(p: Progress, a: Activity, now = new Date()): Progress {
  const k = dayKey(now);
  const day = p.log[k] ?? [];
  if (day.includes(a)) return p;
  return { ...p, log: { ...p.log, [k]: [...day, a] } };
}

export function markRead(p: Progress, slug: string, now = new Date()): Progress {
  return logActivity({ ...p, read: { ...p.read, [slug]: dayKey(now) } }, "read", now);
}

export function unmarkRead(p: Progress, slug: string): Progress {
  const read = { ...p.read };
  delete read[slug];
  return { ...p, read };
}

/** Aktueller Stand einer Vokabel: gespeicherter Wiederholungsstand oder Ausgangswert. */
export function stateOf(p: Progress, v: Vocab, now = new Date()): SrsState & { isNew: boolean } {
  const e = p.srs[v.id];
  if (e) return { stage: e.stage, due: new Date(e.due), lapses: e.lapses, isNew: false };
  // Ohne Eintrag: neue Wörter (Stufe 0) sind noch nicht fällig, vorhandene Beispielwörter schon
  return { stage: v.stage, due: now, lapses: 0, isNew: v.stage === 0 };
}

export function recordReview(p: Progress, v: Vocab, r: SrsResult, now = new Date()) {
  const s = stateOf(p, v, now);
  const out = review(s, r, now, p.settings.intervals);
  const next: Progress = {
    ...p,
    srs: {
      ...p.srs,
      [v.id]: { stage: out.stage, due: out.due.toISOString(), lapses: out.lapses, last: now.toISOString(), first: p.srs[v.id]?.first ?? now.toISOString() },
    },
  };
  return { progress: logActivity(next, "review", now), outcome: out };
}

/** Fällige Wörter (ohne neue), überfälligste zuerst. */
export function dueWords(p: Progress, words: Vocab[], now = new Date()) {
  return words
    .map((v) => ({ v, s: stateOf(p, v, now) }))
    .filter(({ s }) => !s.isNew && s.due.getTime() <= now.getTime())
    .sort((a, b) => a.s.due.getTime() - b.s.due.getTime())
    .map(({ v }) => v);
}

export function newWords(p: Progress, words: Vocab[]) {
  return words.filter((v) => !p.srs[v.id] && v.stage === 0);
}

/** Wochentage Mo–So der aktuellen Woche mit „gelernt“-Markierung. */
export function week(p: Progress, now = new Date()) {
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const labels = ["L", "Ma", "Mi", "J", "V", "S", "D"];
  return labels.map((d, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    const k = dayKey(day);
    return { d, done: (p.log[k]?.length ?? 0) > 0, today: k === dayKey(now) };
  });
}

/** Gespeicherten Text einlesen; unbekannte oder kaputte Daten ergeben einen leeren Stand. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return emptyProgress();
  try {
    const d = JSON.parse(raw);
    if (!d || d.v !== 1) return emptyProgress();
    const base = emptyProgress();
    return {
      ...base,
      ...d,
      settings: { ...base.settings, ...(d.settings ?? {}) },
    };
  } catch {
    return emptyProgress();
  }
}
