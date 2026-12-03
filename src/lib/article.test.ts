import { test } from "node:test";
import assert from "node:assert/strict";
import { segmentParagraphs, speechText, segmentAt } from "./article.ts";

const paras = ["Se [[mudó|mudarse]] a Chile.", "Huele a [[lluvia|lluvia]]."];

test("Vorlesetext ohne Markierungen", () => {
  assert.equal(speechText(paras), "Se mudó a Chile.\n\nHuele a lluvia.");
});

test("Segmente passen zu den Positionen im Vorlesetext", () => {
  const text = speechText(paras);
  const segs = segmentParagraphs(paras);
  for (const para of segs) for (const s of para) assert.equal(text.slice(s.start, s.start + s.text.length), s.text);
  const mudo = segs[0].find((s) => s.key === "mudarse")!;
  assert.equal(mudo.text, "mudó");
  assert.equal(segmentAt(segs, text.indexOf("lluvia"))?.key, "lluvia");
});

import { articles, packs } from "./sample-data.ts";

test("alle Beispieltexte: jedes markierte Wort hat eine Annotation", () => {
  for (const a of articles) {
    const segs = segmentParagraphs(a.paragraphs);
    const text = speechText(a.paragraphs);
    for (const para of segs)
      for (const s of para) {
        if (s.key) assert.ok(a.tokens[s.key], `${a.slug}: fehlende Annotation „${s.key}“`);
        assert.equal(text.slice(s.start, s.start + s.text.length), s.text);
      }
    assert.ok(a.questions.length >= 3, `${a.slug}: zu wenige Fragen`);
  }
  assert.equal(new Set(articles.map((a) => a.slug)).size, articles.length);
});

test("Vokabelpakete haben eindeutige IDs und Beispielsätze", () => {
  for (const p of packs) for (const w of p.words) assert.ok(w.ex && w.exDe, `${p.id}: ${w.es}`);
  assert.equal(new Set(packs.map((p) => p.id)).size, packs.length);
});
