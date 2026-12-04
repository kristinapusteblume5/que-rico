// Lernstand: reine Datenfunktionen (ohne Browser), damit sie testbar sind.
// Gespeichert wird vorerst auf dem Gerät (siehe store.ts). Beim Umzug zu Supabase
// bleibt diese Struktur gleich – nur der Speicherort ändert sich.

import { DEFAULT_INTERVALS, review, type SrsState } from "./srs.ts";
import type { Article, MistakeCategory, SrsResult, Vocab } from "./types.ts";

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
  mistakes: MistakeEntry[]; // aus dem KI-Feedback, für das Fehlerprofil
  generated: Article[]; // von der KI geschriebene Texte
  grammar: Record<string, { level: number; date: string }>; // Grammatikthema → erreichte Stufe
}

export interface MistakeEntry {
  date: string; // YYYY-MM-DD
  category: MistakeCategory;
  topic: string;
  original: string;
  corrected: string;
}

export const emptyProgress = (): Progress => ({
  v: 1,
  read: {},
  srs: {},
  added: [],
  packs: {},
  settings: { intervals: [...DEFAULT_INTERVALS], share: 1 },
  log: {},
  mistakes: [],
  generated: [],
  grammar: {},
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

/** Fehler aus einem Feedback speichern (Hinweise ohne Fehler zählen nicht). Höchstens 500 behalten. */
export function addMistakes(p: Progress, items: { category: string; topic: string; original: string; corrected: string }[], now = new Date()): Progress {
  const date = dayKey(now);
  const fresh = items
    .filter((i) => i.category !== "Alternative")
    .map((i) => ({ date, category: i.category as MistakeCategory, topic: i.topic, original: i.original, corrected: i.corrected }));
  if (!fresh.length) return p;
  return { ...p, mistakes: [...p.mistakes, ...fresh].slice(-500) };
}

export interface MistakeStat {
  label: string;
  category: MistakeCategory;
  count: number;
  trend: "weniger" | "gleich" | "mehr";
  example: string;
}

/** Häufigste Fehler der letzten `days` Tage, gruppiert nach Grammatikthema (sonst Kategorie). */
export function mistakeStats(p: Progress, now = new Date(), days = 30): MistakeStat[] {
  const day = 86400000;
  const since = dayKey(new Date(now.getTime() - days * day));
  const mid = dayKey(new Date(now.getTime() - (days / 2) * day));
  const groups = new Map<string, { category: MistakeCategory; recent: number; older: number; last: MistakeEntry }>();
  for (const m of p.mistakes) {
    if (m.date < since) continue;
    const label = m.topic || m.category;
    const g = groups.get(label) ?? { category: m.category, recent: 0, older: 0, last: m };
    if (m.date >= mid) g.recent++;
    else g.older++;
    g.last = m;
    groups.set(label, g);
  }
  return [...groups.entries()]
    .map(([label, g]) => ({
      label,
      category: g.category,
      count: g.recent + g.older,
      trend: (g.recent > g.older ? "mehr" : g.recent < g.older ? "weniger" : "gleich") as MistakeStat["trend"],
      example: `${g.last.original} → ${g.last.corrected}`,
    }))
    .sort((a, b) => b.count - a.count);
}

/** Lektion abschließen: Stufe mindestens 1 (höhere Stufen bleiben erhalten). */
export function completeLesson(p: Progress, id: string, level = 1, now = new Date()): Progress {
  const cur = p.grammar[id]?.level ?? 0;
  return logActivity({ ...p, grammar: { ...p.grammar, [id]: { level: Math.max(cur, level), date: dayKey(now) } } }, "grammar", now);
}

export const grammarLevel = (p: Progress, id: string) => p.grammar[id]?.level ?? 0;
