import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeArticle, normalizeFeedback } from "./validate.ts";

test("Feedback: unbekannte Kategorie, leere und unveränderte Einträge", () => {
  const f = normalizeFeedback({
    overall: "Gut verständlich.",
    items: [
      { original: "es en", corrected: "está en", category: "Grammatik", topic: "Ser und Estar", explanation: "Ort → estar" },
      { original: "x", corrected: "x", category: "Wortwahl", explanation: "keine Änderung" },
      { original: "por", corrected: "durante", category: "Alternative", explanation: "Stil" },
      { original: "a", corrected: "b", category: "Quatsch", explanation: "?" },
      { original: "", corrected: "b", category: "Grammatik" },
    ],
    natural: "Mi café está en el centro.",
    correct: ["Gut: estoy feliz"],
  })!;
  assert.equal(f.items.length, 3);
  assert.equal(f.items[2].category, "Grammatik");
  assert.equal(normalizeFeedback({ items: [] }), null);
});

test("Text: Markierungen ohne Annotation werden entfernt, Slug ist sauber", () => {
  const a = normalizeArticle(
    {
      title: "Café con Ana",
      paragraphs: ["Ana [[pide|pedir]] un café y [[sonríe|sonreir]]."],
      tokens: [{ key: "pedir", lemma: "pedir", de: "bestellen", pos: "Verb", context: "bestellt" }],
      questions: ["¿Qué pide Ana?"],
    },
    { topic: "Cafés", level: "A2–B1", id: "abc" },
  )!;
  assert.equal(a.slug, "cafe-con-ana-abc");
  assert.equal(a.paragraphs[0], "Ana [[pide|pedir]] un café y sonríe.");
  assert.ok(a.tokens.pedir);
  assert.equal(normalizeArticle({ title: "", paragraphs: [] }, { topic: "", level: "", id: "x" }), null);
});
