// Prüft und bereinigt, was die KI zurückgibt. Nichts davon wird ungeprüft angezeigt oder gespeichert.

import type { Article, PartOfSpeech, Region, Token } from "../types.ts";
import { FEEDBACK_CATEGORIES, type FeedbackItem, type FeedbackResult } from "./types.ts";

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const arr = (v: unknown) => (Array.isArray(v) ? v : []);

export function normalizeFeedback(raw: unknown): FeedbackResult | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const items: FeedbackItem[] = arr(r.items)
    .map((it) => {
      const i = (it ?? {}) as Record<string, unknown>;
      const category = FEEDBACK_CATEGORIES.includes(i.category as never) ? (i.category as FeedbackItem["category"]) : "Grammatik";
      return { original: str(i.original, 300), corrected: str(i.corrected, 300), category, topic: str(i.topic, 80), explanation: str(i.explanation, 400) };
    })
    // Einträge ohne echte Änderung sind keine Korrektur – außer als Hinweis
    .filter((i) => i.original && i.corrected && (i.original !== i.corrected || i.category === "Alternative"))
    .slice(0, 8);
  const overall = str(r.overall, 400);
  if (!overall) return null;
  return { overall, items, natural: str(r.natural, 2000), correct: arr(r.correct).map((c) => str(c, 300)).filter(Boolean).slice(0, 3) };
}

const POS: PartOfSpeech[] = ["Substantiv", "Verb", "Adjektiv", "Adverb", "Ausdruck", "Präposition", "Pronomen", "Konjunktion"];
const ANNOT = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50);

/** Macht aus der KI-Antwort einen Lesetext. Markierte Wörter ohne Annotation werden zu normalem Text. */
export function normalizeArticle(raw: unknown, meta: { topic: string; level: string; id: string }): Article | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const tokens: Record<string, Token> = {};
  for (const t of arr(r.tokens)) {
    const o = (t ?? {}) as Record<string, unknown>;
    const key = str(o.key, 60);
    const lemma = str(o.lemma, 80);
    const de = str(o.de, 120);
    if (!key || !lemma || !de) continue;
    const region = ["latam", "es", "both"].includes(o.region as string) ? (o.region as Region) : undefined;
    tokens[key] = {
      lemma,
      de,
      pos: POS.includes(o.pos as PartOfSpeech) ? (o.pos as PartOfSpeech) : "Ausdruck",
      context: str(o.context, 300),
      example: str(o.example, 200) || undefined,
      exampleDe: str(o.exampleDe, 200) || undefined,
      isNew: o.isNew === true,
      region,
      regionNote: str(o.regionNote, 120) || undefined,
    };
  }
  const paragraphs = arr(r.paragraphs)
    .map((p) => str(p, 1500).replace(ANNOT, (m, word, key) => (tokens[key] ? m : word)))
    .filter(Boolean)
    .slice(0, 6);
  const title = str(r.title, 120);
  if (!title || paragraphs.length === 0) return null;
  const questions = arr(r.questions).map((q) => str(q, 200)).filter(Boolean).slice(0, 5);
  const words = paragraphs.join(" ").split(/\s+/).length;
  return {
    slug: `${slugify(title) || "texto"}-${meta.id}`,
    title,
    kicker: str(r.kicker, 40) || "Kleine Geschichte",
    intro: str(r.intro, 300),
    topics: [meta.topic],
    level: meta.level,
    minutes: Math.max(1, Math.round(words / 70)),
    region: "latam",
    paragraphs,
    tokens,
    questions: questions.length ? questions : ["¿Qué te gustó del texto?"],
  };
}
