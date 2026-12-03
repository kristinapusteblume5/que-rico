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
