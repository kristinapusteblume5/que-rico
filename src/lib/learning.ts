// Lernlogik: Was steht heute an? Welche Wörter kommen in die Wiederholung?
// Verbindet Beispielinhalte mit dem gespeicherten Lernstand.

import { dayKey, dueWords, newWords, stateOf, type Progress } from "./progress.ts";
import { articles, collection, packs, reviewSession, type ReviewCard, type VocabPack } from "./sample-data.ts";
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

/** Karten für die Wiederholung: erst fällige, dann noch nicht gelernte neue Wörter. */
export function buildQueue(p: Progress, now = new Date()): ReviewCard[] {
  const fresh = todaysNewWords(p, now).filter((v) => !p.srs[v.id]);
  const words = [...dueToday(p, now), ...fresh];
  return words.map((v, i) => {
    const preset = reviewSession.find((c) => c.vocab.id === v.id);
    if (preset) return { ...preset, vocab: v };
    const st = stateOf(p, v, now);
    // Neue Wörter zuerst erkennen, bekannte auch selbst eingeben
    if (st.isNew || i % 2 === 0) return { kind: "es-de", vocab: v } as ReviewCard;
    const bare = v.es.replace(/^(el|la|los|las) /, "");
    return { kind: "de-es", vocab: v, answers: [v.es, bare, ...v.es.split(" / ")] } as ReviewCard;
  });
}

export function activeVocabCount(p: Progress) {
  return allVocab(p).filter((v) => stateOf(p, v).stage >= 4).length;
}
