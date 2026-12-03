// Gemeinsame Datentypen. Sie entsprechen bereits dem geplanten Datenbankmodell,
// damit die Beispieldaten später 1:1 durch Supabase-Daten ersetzt werden können.

export type Region = "latam" | "es" | "both";

export type PartOfSpeech =
  | "Substantiv"
  | "Verb"
  | "Adjektiv"
  | "Adverb"
  | "Ausdruck"
  | "Präposition"
  | "Pronomen"
  | "Konjunktion";

export type SrsResult = "falsch" | "unsicher" | "richtig";

export interface Vocab {
  id: string;
  es: string;
  de: string;
  pos: PartOfSpeech;
  gender?: "m" | "f";
  exampleEs: string;
  exampleDe: string;
  more?: string[];
  region?: Region;
  regionNote?: string;
  verb?: string; // Infinitiv, falls Verbkarte vorhanden
  stage: number; // 0 = neu … 6 = sicher
  due?: string;
  sourceText?: string;
}

/** Annotation eines Wortes im Lesetext (wird bei der Textgenerierung erzeugt). */
export interface Token {
  lemma: string;
  de: string;
  pos: PartOfSpeech;
  context: string; // Erklärung im konkreten Satz
  example?: string;
  exampleDe?: string;
  isNew?: boolean;
  region?: Region;
  regionNote?: string;
}

export interface Article {
  slug: string;
  title: string;
  kicker: string; // Textart
  intro: string;
  topics: string[];
  level: string;
  minutes: number;
  region: Region;
  /** Absätze; Wörter in [[eckigen Klammern]] sind annotiert. */
  paragraphs: string[];
  tokens: Record<string, Token>;
  questions: string[];
  done?: boolean;
}

export interface VerbForms {
  infinitive: string;
  de: string;
  irregular: string;
  presente: [string, string][];
  more: { tense: string; form: string; note?: string; level: "A2" | "B1" | "B2" }[];
  example: { es: string; de: string };
}

export type Phase = 1 | 2 | 3;

export interface GrammarTopic {
  id: string;
  phase: Phase;
  title: string;
  short: string;
  level: 0 | 1 | 2 | 3; // erreichte Lernstufe
  current?: boolean;
}

export type MistakeCategory =
  | "Grammatik"
  | "Verb-/Zeitform"
  | "Wortwahl"
  | "Präposition"
  | "Unnatürlich"
  | "Rechtschreibung";

export interface FeedbackItem {
  original: string;
  corrected: string;
  category: MistakeCategory | "Korrekt" | "Alternative";
  topic?: string;
  explanation: string;
}
