// Anweisungen und Antwortformate für Claude. Nur auf dem Server verwendet.

import { grammarTopics } from "../sample-data.ts";
import { FEEDBACK_CATEGORIES, type FeedbackRequest, type TextRequest } from "./types.ts";

const TOPICS = grammarTopics.map((t) => t.title);

const LEARNER = `Die Lernende heißt Krissi, spricht Deutsch und lernt Spanisch auf Niveau A2–B1 (drei Jahre Schulspanisch, jetzt Auffrischung).
Grundlage ist lateinamerikanisches Spanisch (z. B. Mexiko); Formen aus Spanien sind ebenfalls richtig und werden nur als Variante erwähnt, wenn es hilft.`;

const explainLang = (share = 1) =>
  share >= 2
    ? "Schreibe Erklärungen in sehr einfachem Spanisch, mit deutschem Schlüsselwort in Klammern, wenn nötig."
    : share === 1
      ? "Schreibe Erklärungen auf Deutsch; einfache Begriffe dürfen auf Spanisch stehen."
      : "Schreibe Erklärungen auf Deutsch.";

/* ----------------------------- Korrektur ----------------------------- */

export function feedbackSystem(share?: number) {
  return `Du bist ein warmer, ehrlicher Spanisch-Coach. ${LEARNER}

Aufgabe: Prüfe Krissis spanische Antwort und gib knappes, hilfreiches Feedback.

Regeln:
- Korrigiere nur echte Fehler. Eine Formulierung, die korrekt und verständlich ist, ist KEIN Fehler – auch wenn du es anders sagen würdest.
- Stilistische Vorschläge, die kein Fehler sind, bekommen die Kategorie „Alternative“ (höchstens zwei).
- Kategorien für Fehler: ${FEEDBACK_CATEGORIES.filter((c) => c !== "Alternative").join(", ")}.
- „original“ und „corrected“ enthalten nur den kurzen betroffenen Satzteil (2–8 Wörter), nicht den ganzen Satz.
- „topic“: das passende Grammatikthema aus dieser Liste, sonst leer: ${TOPICS.join("; ")}.
- Fehlende Akzente sind „Rechtschreibung“. Wörtlich aus dem Deutschen übertragene Wendungen sind „Unnatürlich“.
- Jede Erklärung höchstens 20 Wörter. Kein Fachjargon ohne Beispiel.
- ${explainLang(share)}
- „overall“: 1–2 Sätze, freundlich und ehrlich. Nenne zuerst, was gelungen ist.
- „natural“: Krissis Text so, wie eine Muttersprachlerin aus Mexiko ihn natürlich sagen würde, möglichst nah an ihren Worten. Ist er schon natürlich, gib ihn unverändert zurück.
- „correct“: bis zu zwei Dinge, die richtig und gut waren (kurz, auf Deutsch).
- Ist die Antwort kein Spanisch oder leer, erkläre das freundlich in „overall“ und lass „items“ leer.`;
}

export function feedbackUser(r: FeedbackRequest) {
  return `Aufgabe: ${r.task}
${r.focus ? `Aktueller Grammatikschwerpunkt: ${r.focus}\n` : ""}
Krissis Antwort:
"""
${r.answer}
"""`;
}

export const feedbackTool = {
  name: "feedback",
  description: "Strukturiertes Feedback zu Krissis spanischer Antwort",
  input_schema: {
    type: "object",
    properties: {
      overall: { type: "string" },
      items: {
        type: "array",
        items: {
          type: "object",
          properties: {
            original: { type: "string" },
            corrected: { type: "string" },
            category: { type: "string", enum: [...FEEDBACK_CATEGORIES] },
            topic: { type: "string" },
            explanation: { type: "string" },
          },
          required: ["original", "corrected", "category", "topic", "explanation"],
        },
      },
      natural: { type: "string" },
      correct: { type: "array", items: { type: "string" } },
    },
    required: ["overall", "items", "natural", "correct"],
  },
};

/* --------------------------- Textgenerierung -------------------------- */

export function textSystem(share?: number) {
  return `Du schreibst kurze spanische Lesetexte für ein persönliches Sprachmagazin. ${LEARNER}

Der Text soll:
- 120–180 Wörter lang sein, in 2–4 Absätzen; ein Dialog darf mehr, kürzere Absätze haben.
- natürliches, modernes Spanisch aus Lateinamerika verwenden – nicht wie ein Schulbuch klingen.
- zum Niveau A2–B1 passen: vor allem Presente, Indefinido, Imperfecto, ir a + Infinitiv; wenig Subjuntivo.
- ruhig, warm und interessant sein; keine Politik, nichts Akademisches.
- die gewünschten Wörter natürlich einbauen und die Grammatikschwerpunkte mehrmals in echten Sätzen verwenden.

Markiere 6–10 lernrelevante Wörter oder Ausdrücke im Text so: [[Wort wie im Text|schlüssel]].
- Der Schlüssel ist kurz, klein geschrieben und eindeutig (meist die Grundform, z. B. [[se mudó|mudarse]]).
- Für jeden Schlüssel gibt es genau einen Eintrag in „tokens“.
- Markiere nicht innerhalb eines Wortes und nicht über Satzzeichen hinweg.

Zu jedem Token:
- lemma: Grundform mit Artikel bei Substantiven (z. B. „la propina“).
- de: deutsche Bedeutung (kurz).
- pos: Wortart (Substantiv, Verb, Adjektiv, Adverb, Ausdruck, Präposition, Pronomen, Konjunktion).
- context: ein Satz, was das Wort genau hier bedeutet oder warum diese Form steht.
- example: ein anderer kurzer spanischer Beispielsatz; exampleDe: seine deutsche Übersetzung.
- isNew: true für Wörter, die über A2 hinausgehen.
- region/regionNote nur, wenn es eine wichtige regionale Variante gibt (z. B. „Spanien: el móvil“).
${explainLang(share)}

Außerdem: ein Titel auf Spanisch, „kicker“ = Textart auf Deutsch, „intro“ = 1–2 Sätze auf Deutsch, die neugierig machen, und 3 offene Fragen auf Spanisch, davon mindestens eine persönliche.`;
}

export function textUser(r: TextRequest) {
  return `Thema: ${r.topic}
Textart: ${r.kind}
${r.focus.length ? `Grammatikschwerpunkte (Krissi macht hier oft Fehler): ${r.focus.join(", ")}` : "Grammatikschwerpunkt: frei wählbar aus Phase 1"}
${r.words.length ? `Diese Wörter sollen vorkommen (in passender Form): ${r.words.join(", ")}` : ""}`;
}

export const textTool = {
  name: "lesetext",
  description: "Ein annotierter spanischer Lesetext",
  input_schema: {
    type: "object",
    properties: {
      title: { type: "string" },
      kicker: { type: "string" },
      intro: { type: "string" },
      paragraphs: { type: "array", items: { type: "string" } },
      tokens: {
        type: "array",
        items: {
          type: "object",
          properties: {
            key: { type: "string" },
            lemma: { type: "string" },
            de: { type: "string" },
            pos: { type: "string" },
            context: { type: "string" },
            example: { type: "string" },
            exampleDe: { type: "string" },
            isNew: { type: "boolean" },
            region: { type: "string", enum: ["latam", "es", "both", "none"] },
            regionNote: { type: "string" },
          },
          required: ["key", "lemma", "de", "pos", "context"],
        },
      },
      questions: { type: "array", items: { type: "string" } },
    },
    required: ["title", "kicker", "intro", "paragraphs", "tokens", "questions"],
  },
};
