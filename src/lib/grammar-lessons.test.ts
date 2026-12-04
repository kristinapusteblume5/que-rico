import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons } from "./grammar-lessons.ts";
import { articles, grammarTopics } from "./sample-data.ts";
import { speechText } from "./article.ts";

test("jede Phase-1-Lektion existiert, Zitate stehen wirklich im Text", () => {
  const phase1 = grammarTopics.filter((t) => t.phase === 1).map((t) => t.id);
  assert.deepEqual(lessons.map((l) => l.id).sort(), [...phase1].sort());
  for (const l of lessons) {
    assert.ok(l.cards.length >= 1 && l.examples.length >= 3, l.id);
    for (const f of l.fromText) {
      const a = articles.find((x) => x.slug === f.slug);
      assert.ok(a, `${l.id}: Text ${f.slug} fehlt`);
      assert.ok(speechText(a!.paragraphs).includes(f.es), `${l.id}: „${f.es}“ nicht in ${f.slug}`);
    }
  }
});
