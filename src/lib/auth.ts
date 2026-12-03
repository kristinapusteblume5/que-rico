// Einfacher Zugangsschutz für die KI-Funktionen: ein Passwort (APP_PASSWORD) und ein
// signiertes Cookie. Reicht für eine App mit einer Nutzerin und verhindert, dass Fremde
// über die Adresse deine KI-Kosten verursachen.

import { createHmac, timingSafeEqual } from "node:crypto";

export const COOKIE = "qr_session";
export const MAX_AGE = 60 * 60 * 24 * 180; // 180 Tage

function secret() {
  const s = process.env.APP_SECRET || process.env.APP_PASSWORD;
  if (!s) throw new Error("APP_PASSWORD fehlt");
  return s;
}

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function createToken(now = Date.now()) {
  const payload = `krissi.${now + MAX_AGE * 1000}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token: string | undefined, now = Date.now()) {
  if (!token) return false;
  const i = token.lastIndexOf(".");
  if (i < 0) return false;
  const payload = token.slice(0, i);
  const sig = Buffer.from(token.slice(i + 1));
  let expected: Buffer;
  try {
    expected = Buffer.from(sign(payload));
  } catch {
    return false;
  }
  if (sig.length !== expected.length || !timingSafeEqual(sig, expected)) return false;
  const exp = Number(payload.split(".")[1]);
  return Number.isFinite(exp) && exp > now;
}

export function checkPassword(input: string) {
  const pw = process.env.APP_PASSWORD;
  if (!pw) return false;
  const a = createHmac("sha256", "cmp").update(input).digest();
  const b = createHmac("sha256", "cmp").update(pw).digest();
  return timingSafeEqual(a, b);
}

export const authConfigured = () => !!process.env.APP_PASSWORD;
