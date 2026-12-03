// Gemeinsame Typen für die KI-Funktionen (Server und Oberfläche).

import type { MistakeCategory } from "../types.ts";

export const FEEDBACK_CATEGORIES = ["Grammatik", "Verb-/Zeitform", "Wortwahl", "Präposition", "Unnatürlich", "Rechtschreibung", "Alternative"] as const;
export type FeedbackCategory = MistakeCategory | "Alternative";

export interface FeedbackItem {
  original: string;
  corrected: string;
  category: FeedbackCategory;
  topic: string; // Grammatikthema (Titel aus dem Lernpfad) oder ""
  explanation: string;
}

export interface FeedbackResult {
  overall: string;
  items: FeedbackItem[];
  natural: string;
  correct: string[];
}

export interface FeedbackRequest {
  task: string; // Aufgabe oder Frage, auf die geantwortet wurde
  answer: string; // Krissis Antwort auf Spanisch
  focus?: string; // z. B. „Ser und Estar“
  share?: number; // 0 wenig, 1 gemischt, 2 viel Spanisch in Erklärungen
}

export interface TextRequest {
  topic: string;
  kind: string; // Textart
  focus: string[]; // Grammatikthemen mit häufigen Fehlern
  words: string[]; // Wörter, die vorkommen sollen (fällige / neue)
  share?: number;
}

export type AiError = "not-configured" | "login" | "failed" | "offline";
