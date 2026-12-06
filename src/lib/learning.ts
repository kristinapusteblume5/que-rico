// Lernlogik: Was steht heute an? Welche Wörter kommen in die Wiederholung?
// Verbindet Beispielinhalte mit dem gespeicherten Lernstand.

import { dayKey, dueWords, grammarLevel, newWords, stateOf, type Progress } from "./progress.ts";
import { articles, collection, grammarTopics, packs, promptPool, reviewSession, type PracticePrompt, type ReviewCard, type VocabPack } from "./sample-data.ts";
import type { Article, Vocab } from "./types.ts";

export const NEW_PER_DAY = 5;
export const REVIEW_LIMIT = 20;

export function packVocab(pack: VocabPack): Vocab[] {
  return pack.words.map((w, i) => ({
    id: `pack:${pack.id}:${i}`,
    es: w.es,
    de: w.de,
    pos: w.pos,
    exampleEs: w.ex,
    exampleDe: w.exDe,
    regionNote: w.note,
    stage: 0,
    sourceText: `Paket: ${pack.title}`,
  }));
}

/** Alle Wörter: Beispielsammlung, eigene Wörter aus Texten und Wörter aktiver Pakete. */
export function allVocab(p: Progress): Vocab[] {
  const packWords = packs.filter((pk) => p.packs[pk.id]).flatMap(packVocab);
  const ids = new Set<string>();
  return [...collection, ...p.added, ...packWords].filter((v) => (ids.has(v.id) ? false : (ids.add(v.id), true)));
}

/** Wie viele Wörter eines Pakets schon mindestens einmal wiederholt wurden. */
export function packLearned(p: Progress, pack: VocabPack) {
  return packVocab(pack).filter((v) => p.srs[v.id]).length;
}

/** Alle Texte: feste Magazintexte und von der KI geschriebene. */
export function allArticles(p: Progress): Article[] {
  return [...articles, ...p.generated];
}

export function articleHref(p: Progress, a: Article) {
  return p.generated.some((g) => g.slug === a.slug) ? `/lesen/eigen?id=${encodeURIComponent(a.slug)}` : `/lesen/${a.slug}`;
}

/** Text des Tages: heute gelesen → dieser, sonst der erste ungelesene. */
export function todaysArticle(p: Progress, now = new Date()) {
  const today = dayKey(now);
  const all = allArticles(p);
  return all.find((a) => p.read[a.slug] === today) ?? all.find((a) => !p.read[a.slug]) ?? all[0];
}

/** Neue Wörter für heute: aus Texten (Sammlung) plus das Tempo jedes aktiven Pakets.
 *  Enthält auch die heute schon gelernten, damit „5 / 5“ den Tagesstand zeigt. */
export function todaysNewWords(p: Progress, now = new Date()): Vocab[] {
  const today = dayKey(now);
  const seenToday = (v: Vocab) => !!p.srs[v.id]?.first && dayKey(new Date(p.srs[v.id].first!)) === today;
  const pick = (words: Vocab[], n: number) => [...words.filter(seenToday), ...newWords(p, words)].slice(0, n);
  const fromText = [...collection, ...p.added].filter((v) => v.stage === 0);
  const packNew = packs.filter((pk) => p.packs[pk.id]).flatMap((pk) => pick(packVocab(pk), p.packs[pk.id].pace));
  return [...pick(fromText, NEW_PER_DAY), ...packNew];
}

export function dueToday(p: Progress, now = new Date()) {
  return dueWords(p, allVocab(p), now).slice(0, REVIEW_LIMIT);
}

export type QueueMode = "neu" | "faellig" | "alle";

/** Karten für eine Sitzung: neue Wörter (noch nie gesehen) und/oder fällige Wiederholungen. */
export function buildQueue(p: Progress, now = new Date(), mode: QueueMode = "alle", limit = REVIEW_LIMIT): ReviewCard[] {
  const fresh = mode === "faellig" ? [] : todaysNewWords(p, now).filter((v) => !p.srs[v.id]);
  const due = mode === "neu" ? [] : dueToday(p, now).slice(0, limit);
  const freshCards: ReviewCard[] = fresh.map((v) => ({ kind: "es-de", vocab: v }));
  const dueCards: ReviewCard[] = due.map((v, i) => {
    const preset = reviewSession.find((c) => c.vocab.id === v.id);
    // Lücken- und Verbübungen nur, wenn die Grammatik dazu schon dran war
    const topic = preset && "topic" in preset ? preset.topic : undefined;
    if (preset && (!topic || grammarLevel(p, topic) > 0)) return { ...preset, vocab: v };
    // abwechselnd: Spanisch → Deutsch und Deutsch → Spanisch
    return i % 2 === 0 ? { kind: "es-de", vocab: v } : { kind: "de-es", vocab: v, answers: [v.es] };
  });
  return [...freshCards, ...dueCards];
}

export function activeVocabCount(p: Progress) {
  return allVocab(p).filter((v) => stateOf(p, v).stage >= 4).length;
}

/** Aktuelles Grammatikthema: das erste aus Phase 1, das noch nicht abgeschlossen ist. */
export function currentGrammarTopic(p: Progress) {
  const phase1 = grammarTopics.filter((t) => t.phase === 1);
  return phase1.find((t) => grammarLevel(p, t.id) === 0) ?? phase1[phase1.length - 1];
}

/* ----------------------------- Tageslektion ----------------------------- */

export type StepId = "neu" | "wiederholen" | "lesen" | "grammatik" | "sprechen";
export type LessonMode = "short" | "full";

export interface DailyStep {
  id: StepId;
  title: string;
  detail: string;
  href: string;
  path: string; // ohne Parameter, zum Erkennen der aktuellen Seite
  minutes: number;
  done: boolean;
  value: string;
  unit: string;
}

/** Die Schritte des Tages: kurz (ca. 5 Min.) oder komplett (ca. 15 Min.). */
export function dailySteps(p: Progress, mode: LessonMode, now = new Date()): DailyStep[] {
  const today = dayKey(now);
  const log = p.log[today] ?? [];
  const fresh = todaysNewWords(p, now);
  const freshDone = fresh.filter((v) => p.srs[v.id]).length;
  const due = dueToday(p, now).length;
  const article = todaysArticle(p, now);
  const read = p.read[article.slug] === today;
  const grammar = currentGrammarTopic(p);
  const reviewLimit = mode === "short" ? 10 : REVIEW_LIMIT;
  const all: (DailyStep & { short: boolean })[] = [
    {
      id: "neu",
      title: "Neue Wörter",
      detail: fresh.slice(0, 3).map((v) => v.es).join(", ") + (fresh.length > 3 ? " …" : ""),
      href: "/vokabeln/wiederholen?modus=neu",
      path: "/vokabeln/wiederholen",
      minutes: 2,
      done: fresh.length === 0 || freshDone === fresh.length,
      value: `${freshDone} / ${fresh.length}`,
      unit: "gelernt",
      short: false,
    },
    {
      id: "wiederholen",
      title: "Wiederholen",
      detail: due ? "Karteikarten wischen" : "alles wiederholt",
      href: `/vokabeln/wiederholen?modus=faellig&n=${reviewLimit}`,
      path: "/vokabeln/wiederholen",
      minutes: mode === "short" ? 2 : 4,
      done: due === 0,
      value: String(Math.min(due, reviewLimit)),
      unit: "fällig",
      short: true,
    },
    {
      id: "lesen",
      title: "Lesen & hören",
      detail: article.title,
      href: articleHref(p, article),
      path: articleHref(p, article).split("?")[0],
      minutes: article.minutes,
      done: read,
      value: read ? "✓" : String(article.minutes),
      unit: read ? "gelesen" : "Min.",
      short: true,
    },
    {
      id: "grammatik",
      title: grammar.title,
      detail: "Grammatik · dein aktuelles Thema",
      href: `/grammatik/${grammar.id}`,
      path: `/grammatik/${grammar.id}`,
      minutes: 3,
      done: log.includes("grammar"),
      value: log.includes("grammar") ? "✓" : "3",
      unit: log.includes("grammar") ? "geübt" : "Min.",
      short: false,
    },
    {
      id: "sprechen",
      title: "Selbst sprechen",
      detail: "Eine Frage – frei antworten",
      href: "/sprechen",
      path: "/sprechen",
      minutes: 2,
      done: log.includes("speak"),
      value: log.includes("speak") ? "✓" : "2",
      unit: log.includes("speak") ? "geübt" : "Min.",
      short: true,
    },
  ];
  return all.filter((s) => mode === "full" || s.short).map(({ short, ...s }) => (void short, s));
}

/* ------------------------- Sprechen & Schreiben ------------------------- */

export type PromptKind = "Persönlich" | "Rollenspiel" | "Nacherzählen" | "Eigener Gedanke";
export const promptKinds: PromptKind[] = ["Persönlich", "Rollenspiel", "Nacherzählen", "Eigener Gedanke"];

const dayNumber = (now: Date) => Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86_400_000);

/**
 * Die Fragen des Tages: jeden Tag eine andere pro Art, mit „shift“ blättert man weiter.
 * Nacherzählen bezieht sich auf einen Text, den du schon gelesen hast (sonst den von heute).
 */
export function todaysPrompts(p: Progress, now = new Date(), shift: Partial<Record<PromptKind, number>> = {}): PracticePrompt[] {
  const d = dayNumber(now);
  const pick = <T,>(list: T[], kind: PromptKind) => list[(((d + (shift[kind] ?? 0)) % list.length) + list.length) % list.length];
  const read = allArticles(p).filter((a) => p.read[a.slug]);
  const texts = read.length ? read : [todaysArticle(p, now)];
  const article = pick(texts, "Nacherzählen");
  const past = grammarLevel(p, "indefinido") > 0;
  const q = article.questions.length ? article.questions[(d + (shift["Nacherzählen"] ?? 0)) % article.questions.length] : "";
  return [
    { id: "persoenlich", kind: "Persönlich", ...pick(promptPool["Persönlich"], "Persönlich") },
    { id: "rollenspiel", kind: "Rollenspiel", ...pick(promptPool["Rollenspiel"], "Rollenspiel") },
    {
      id: "nacherzaehlen",
      kind: "Nacherzählen",
      prompt: `Cuenta con tus palabras: «${article.title}». ${q}`.trim(),
      hintDe: past ? "Erzähle den Text nach – gern im Indefinido." : "Erzähle den Text nach – das Präsens reicht völlig.",
    },
    { id: "gedanke", kind: "Eigener Gedanke", ...pick(promptPool["Eigener Gedanke"], "Eigener Gedanke") },
  ];
}
