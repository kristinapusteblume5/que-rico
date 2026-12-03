// Wiederholungssystem (Spaced Repetition) nach Krissis Vorgabe:
// falsch → in derselben Sitzung gleich nochmal, unsicher → am selben Tag nochmal,
// richtig → 1 Tag, danach 3, 7, 14, 30, 60 Tage. Intervalle sind einstellbar.
// Reine Funktionen ohne Datenbank, damit sie leicht testbar bleiben.

import type { SrsResult } from "./types";

export const DEFAULT_INTERVALS = [1, 3, 7, 14, 30, 60]; // Tage je Stufe 1…6

export interface SrsState {
  stage: number; // 0 = neu/im Lernen, 1…n = Stufe im Intervallplan
  due: Date;
  lapses: number;
}

export interface SrsOutcome extends SrsState {
  /** In der laufenden Sitzung erneut zeigen? (falsch: nach ein paar Karten, unsicher: am Ende) */
  requeue: "soon" | "end" | null;
}

const DAY = 24 * 60 * 60 * 1000;

export function review(state: SrsState, result: SrsResult, now = new Date(), intervals = DEFAULT_INTERVALS): SrsOutcome {
  if (result === "falsch") {
    // zwei Stufen zurück, nicht auf null – bereits Gelerntes geht nicht ganz verloren
    const stage = Math.max(0, state.stage - 2);
    return { stage, due: now, lapses: state.lapses + 1, requeue: "soon" };
  }
  if (result === "unsicher") {
    // Stufe bleibt, heute nochmal
    return { stage: state.stage, due: now, lapses: state.lapses, requeue: "end" };
  }
  const stage = Math.min(state.stage + 1, intervals.length);
  const days = intervals[stage - 1];
  return { stage, due: new Date(now.getTime() + days * DAY), lapses: state.lapses, requeue: null };
}

/** Lesbarer Hinweis für die Bewertungsknöpfe, z. B. „in 3 Tagen“. */
export function nextLabel(stage: number, result: SrsResult, intervals = DEFAULT_INTERVALS): string {
  if (result === "falsch") return "gleich nochmal";
  if (result === "unsicher") return "heute nochmal";
  const days = intervals[Math.min(stage + 1, intervals.length) - 1];
  if (days === 1) return "morgen";
  if (days < 30) return `in ${days} Tagen`;
  if (days < 60) return "in einem Monat";
  return `in ${Math.round(days / 30)} Monaten`;
}

/** Fällige Karten zuerst die überfälligsten, maximal `limit`. */
export function pickDue<T extends { due?: Date | string }>(items: T[], now = new Date(), limit = 20): T[] {
  return items
    .filter((i) => i.due && new Date(i.due).getTime() <= now.getTime())
    .sort((a, b) => new Date(a.due!).getTime() - new Date(b.due!).getTime())
    .slice(0, limit);
}
