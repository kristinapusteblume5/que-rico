// Zerlegt einen annotierten Lesetext in Wörter mit Zeichen-Positionen.
// Format im Text: [[angezeigtes Wort|schlüssel]] → antippbar, mit Annotation aus article.tokens.
// Die Positionen braucht das Mitlesen: die Sprachausgabe meldet, bei welchem Zeichen sie ist.

export interface Segment {
  text: string;
  start: number; // Position im gesamten Vorlesetext
  key?: string; // Annotation, falls antippbar
  isWord: boolean;
}

const ANNOT = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;

export function plainParagraph(p: string) {
  return p.replace(ANNOT, "$1");
}

/** Vorlesetext: Absätze mit Leerzeile verbunden. */
export function speechText(paragraphs: string[]) {
  return paragraphs.map(plainParagraph).join("\n\n");
}

export function segmentParagraphs(paragraphs: string[]): Segment[][] {
  let offset = 0;
  return paragraphs.map((p, pi) => {
    const out: Segment[] = [];
    let last = 0;
    let local = 0;
    const pushPlain = (s: string) => {
      for (const part of s.split(/(\s+)/)) {
        if (!part) continue;
        out.push({ text: part, start: offset + local, isWord: !/^\s+$/.test(part) });
        local += part.length;
      }
    };
    for (const m of p.matchAll(ANNOT)) {
      pushPlain(p.slice(last, m.index));
      out.push({ text: m[1], start: offset + local, key: m[2], isWord: true });
      local += m[1].length;
      last = (m.index ?? 0) + m[0].length;
    }
    pushPlain(p.slice(last));
    offset += local + (pi < paragraphs.length - 1 ? 2 : 0);
    return out;
  });
}

/** Welches Segment enthält die Zeichenposition? */
export function segmentAt(segs: Segment[][], charIndex: number): Segment | undefined {
  for (const para of segs) for (const s of para) if (s.isWord && charIndex >= s.start && charIndex < s.start + s.text.length) return s;
  return undefined;
}
