// Ausführen mit: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { review, nextLabel, pickDue } from "./srs.ts";

const now = new Date("2026-12-03T09:00:00Z");
const day = (n: number) => new Date(now.getTime() + n * 86400000);

test("richtig: neue Karte kommt morgen wieder", () => {
  const r = review({ stage: 0, due: now, lapses: 0 }, "richtig", now);
  assert.equal(r.stage, 1);
  assert.equal(r.due.getTime(), day(1).getTime());
  assert.equal(r.requeue, null);
});

test("richtig: Intervallfolge 1, 3, 7, 14, 30, 60", () => {
  let s = { stage: 0, due: now, lapses: 0 };
  const seen: number[] = [];
  for (let i = 0; i < 7; i++) {
    const r = review(s, "richtig", now);
    seen.push(Math.round((r.due.getTime() - now.getTime()) / 86400000));
    s = r;
  }
  assert.deepEqual(seen, [1, 3, 7, 14, 30, 60, 60]);
});

test("falsch: zwei Stufen zurück, gleich nochmal", () => {
  const r = review({ stage: 4, due: now, lapses: 1 }, "falsch", now);
  assert.equal(r.stage, 2);
  assert.equal(r.lapses, 2);
  assert.equal(r.requeue, "soon");
  assert.equal(review({ stage: 1, due: now, lapses: 0 }, "falsch", now).stage, 0);
});

test("unsicher: Stufe bleibt, heute nochmal", () => {
  const r = review({ stage: 3, due: now, lapses: 0 }, "unsicher", now);
  assert.equal(r.stage, 3);
  assert.equal(r.requeue, "end");
});

test("eigene Intervalle", () => {
  const r = review({ stage: 1, due: now, lapses: 0 }, "richtig", now, [2, 5, 10]);
  assert.equal(r.due.getTime(), day(5).getTime());
});

test("Beschriftung der Knöpfe", () => {
  assert.equal(nextLabel(0, "richtig"), "morgen");
  assert.equal(nextLabel(1, "richtig"), "in 3 Tagen");
  assert.equal(nextLabel(4, "richtig"), "in einem Monat");
  assert.equal(nextLabel(2, "falsch"), "gleich nochmal");
});

test("fällige Karten: überfälligste zuerst, Limit", () => {
  const items = [{ id: "a", due: day(-1) }, { id: "b", due: day(1) }, { id: "c", due: day(-3) }, { id: "d" }];
  assert.deepEqual(pickDue(items, now).map((i) => i.id), ["c", "a"]);
  assert.equal(pickDue(items, now, 1).length, 1);
});
