import { test } from "node:test";
import assert from "node:assert/strict";
import { dayKey, dueWords, emptyProgress, markRead, newWords, parseProgress, recordReview, week } from "./progress.ts";

const v = (id: string, stage: number) => ({ id, es: id, de: id, pos: "Substantiv" as const, exampleEs: "", exampleDe: "", stage });
const now = new Date(2026, 11, 3, 21, 0); // Do, 3.12.2026 21:00 Ortszeit

test("dayKey nutzt das lokale Datum", () => {
  assert.equal(dayKey(new Date(2026, 11, 3, 23, 59)), "2026-12-03");
});

test("gelesen markieren speichert Datum und Aktivität", () => {
  const p = markRead(emptyProgress(), "cafe", now);
  assert.equal(p.read.cafe, "2026-12-03");
  assert.deepEqual(p.log["2026-12-03"], ["read"]);
});

test("Wiederholung: richtig verschiebt, eigene Intervalle gelten", () => {
  const p0 = emptyProgress();
  p0.settings.intervals = [2, 4, 8];
  const { progress } = recordReview(p0, v("a", 0), "richtig", now);
  assert.equal(progress.srs.a.stage, 1);
  assert.equal(new Date(progress.srs.a.due).getDate(), 5);
  assert.deepEqual(progress.log["2026-12-03"], ["review"]);
});

test("fällig und neu werden getrennt", () => {
  const words = [v("neu", 0), v("alt", 3)];
  const p = emptyProgress();
  assert.deepEqual(dueWords(p, words, now).map((w) => w.id), ["alt"]);
  assert.deepEqual(newWords(p, words).map((w) => w.id), ["neu"]);
  const { progress } = recordReview(p, words[1], "richtig", now);
  assert.deepEqual(dueWords(progress, words, now), []);
});

test("Woche beginnt am Montag und markiert heute", () => {
  const p = markRead(emptyProgress(), "x", now);
  const w = week(p, now);
  assert.equal(w[3].d, "J");
  assert.equal(w[3].today, true);
  assert.equal(w[3].done, true);
  assert.equal(w[0].done, false);
});

test("kaputte Daten führen nicht zum Absturz", () => {
  assert.deepEqual(parseProgress("{kaputt").read, {});
  assert.deepEqual(parseProgress(JSON.stringify({ v: 1, read: { a: "2026-12-01" } })).settings.intervals.length, 6);
});

import { buildQueue, todaysArticle, todaysNewWords } from "./learning.ts";

test("Text des Tages: erster ungelesener, nach dem Lesen bleibt er heute", () => {
  const p0 = emptyProgress();
  const a = todaysArticle(p0, now);
  const p1 = markRead(p0, a.slug, now);
  assert.equal(todaysArticle(p1, now).slug, a.slug);
  assert.notEqual(todaysArticle(p1, new Date(2026, 11, 4, 9)).slug, a.slug);
});

test("Wiederholung: fällige + 5 neue, gelernte neue bleiben im Tagesstand", () => {
  const p0 = emptyProgress();
  const q = buildQueue(p0, now);
  const fresh = todaysNewWords(p0, now);
  assert.equal(fresh.length, 5);
  assert.ok(q.length > 5);
  let p = p0;
  for (const v of fresh) p = recordReview(p, v, "richtig", now).progress;
  assert.equal(todaysNewWords(p, now).length, 5);
  assert.equal(buildQueue(p, now).filter((c) => fresh.some((f) => f.id === c.vocab.id)).length, 0);
  assert.equal(buildQueue(p0, now, "neu").length, 5);
  assert.ok(buildQueue(p0, now, "faellig").every((c) => !fresh.some((f) => f.id === c.vocab.id)));
  assert.equal(buildQueue(p0, now, "faellig", 3).length, 3);
});

test("aktives Paket bringt sein Tempo an neuen Wörtern", () => {
  const p = { ...emptyProgress(), packs: { "en-el-cafe": { pace: 3, since: "2026-12-03" } } };
  assert.equal(todaysNewWords(p, now).filter((v) => v.id.startsWith("pack:")).length, 3);
});

import { addMistakes, mistakeStats } from "./progress.ts";

test("Fehlerprofil: Alternativen zählen nicht, Gruppierung nach Thema", () => {
  let p = emptyProgress();
  p = addMistakes(p, [
    { category: "Grammatik", topic: "Ser und Estar", original: "es en", corrected: "está en" },
    { category: "Alternative", topic: "", original: "por", corrected: "durante" },
    { category: "Rechtschreibung", topic: "", original: "despues", corrected: "después" },
  ], now);
  p = addMistakes(p, [{ category: "Grammatik", topic: "Ser und Estar", original: "soy cansada", corrected: "estoy cansada" }], now);
  const s = mistakeStats(p, now);
  assert.equal(p.mistakes.length, 3);
  assert.equal(s[0].label, "Ser und Estar");
  assert.equal(s[0].count, 2);
  assert.equal(s[1].label, "Rechtschreibung");
});

import { completeLesson } from "./progress.ts";

test("Lücken- und Verbübungen erst nach der passenden Grammatik", () => {
  const p0 = emptyProgress();
  const hasIndef = (p: typeof p0) => buildQueue(p, now, "faellig", 99).some((c) => c.kind === "verb" && c.vocab.id === "v-acordarse");
  const acordarseDue = buildQueue(p0, now, "faellig", 99).some((c) => c.vocab.id === "v-acordarse");
  if (!acordarseDue) return; // nur prüfen, wenn das Wort heute fällig ist
  assert.equal(hasIndef(p0), false);
  assert.equal(hasIndef(completeLesson(p0, "indefinido")), true);
});

import { todaysPrompts } from "./learning.ts";

test("Sprechen: Fragen wechseln täglich und mit „Andere Frage“", () => {
  const p0 = emptyProgress();
  const a = todaysPrompts(p0, now);
  const b = todaysPrompts(p0, new Date(2026, 11, 4, 9));
  assert.equal(a.length, 4);
  assert.notEqual(a[0].prompt, b[0].prompt);
  assert.notEqual(a[1].prompt, todaysPrompts(p0, now, { Rollenspiel: 1 })[1].prompt);
  assert.deepEqual(todaysPrompts(p0, now).map((x) => x.prompt), a.map((x) => x.prompt));
});
