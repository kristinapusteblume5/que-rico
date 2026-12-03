import { test } from "node:test";
import assert from "node:assert/strict";

process.env.APP_PASSWORD = "geheim";
process.env.APP_SECRET = "test-secret";
const { checkPassword, createToken, verifyToken } = await import("./auth.ts");

test("Passwort", () => {
  assert.equal(checkPassword("geheim"), true);
  assert.equal(checkPassword("Geheim"), false);
  assert.equal(checkPassword(""), false);
});

test("Token: gültig, manipuliert, abgelaufen", () => {
  const t = createToken();
  assert.equal(verifyToken(t), true);
  assert.equal(verifyToken(t.replace("krissi", "fremd")), false);
  assert.equal(verifyToken(t.slice(0, -2) + "xx"), false);
  assert.equal(verifyToken(undefined), false);
  assert.equal(verifyToken(t, Date.now() + 200 * 86400000), false);
});
