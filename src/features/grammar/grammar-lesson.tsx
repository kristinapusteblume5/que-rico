"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Highlight, Orb, RoundLink } from "@/components/ui";
import { FeedbackError, FeedbackPanel, useFeedback } from "@/features/practice/feedback-panel";
import { serEstarLesson as L } from "@/lib/sample-data";

const md = (s: string) =>
  s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
    p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : p,
  );

type Card = {
  w: string;
  tone: "blue" | "lime";
  items: string[];
  forms: [string, string][];
  past: string;
};

const CARDS: Card[] = [
  {
    w: "ser",
    tone: "blue",
    items: ["Identität", "Herkunft", "Beruf", "Charakter", "Beziehung"],
    forms: [
      ["yo", "soy"],
      ["tú", "eres"],
      ["él/ella", "es"],
      ["nosotros", "somos"],
      ["vosotros", "sois"],
      ["ellos", "son"],
    ],
    past: "fui · era",
  },
  {
    w: "estar",
    tone: "lime",
    items: ["Zustand", "Gefühl", "Ort – auch bei Dingen, die sich nie bewegen"],
    forms: [
      ["yo", "estoy"],
      ["tú", "estás"],
      ["él/ella", "está"],
      ["nosotros", "estamos"],
      ["vosotros", "estáis"],
      ["ellos", "están"],
    ],
    past: "estuve · estaba",
  },
];

/** Wendekarte: vorne Verwendung, hinten Konjugation (Presente + Vergangenheit). */
function FlipCard({ card }: { card: Card }) {
  const [flipped, setFlipped] = useState(false);
  const face = "absolute inset-0 overflow-hidden rounded-[28px] p-4 [backface-visibility:hidden]";
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${card.w}: ${flipped ? "Verwendung zeigen" : "Konjugation zeigen"}`}
      className="relative h-[236px] w-full text-left [perspective:900px]"
    >
      <span
        className="absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "none" }}
      >
        {/* Vorderseite */}
        <span className={`${face} bg-paper`}>
          <span className="absolute -right-5 -top-5 opacity-90">
            <Orb tone={card.tone} size={80} />
          </span>
          <span className="relative block font-serif text-[34px] leading-none">{card.w}</span>
          <span className="relative mt-2 block text-[14px] leading-[1.7]">
            {card.items.map((x) => (
              <span key={x} className="block">
                {x}
              </span>
            ))}
          </span>
          <span className="absolute bottom-3.5 right-4 text-[12px] font-semibold text-sage">↻ Formen</span>
        </span>
        {/* Rückseite */}
        <span className={`${face} bg-forest text-paper [transform:rotateY(180deg)]`}>
          <span className="flex items-baseline justify-between">
            <span className="font-serif text-[28px] leading-none text-lime">{card.w}</span>
            <span className="text-[11px] text-[#c9d6cd]">Presente</span>
          </span>
          <span className="mt-2 block space-y-[3px]">
            {card.forms.map(([p, f]) => (
              <span key={p} className="flex items-baseline justify-between gap-2">
                <span className="text-[11px] text-[#c9d6cd]">{p}</span>
                <span className="font-serif text-[18px] leading-tight">{f}</span>
              </span>
            ))}
          </span>
          <span className="mt-2 block border-t border-white/15 pt-1.5 text-[11px] text-[#c9d6cd]">
            Vergangenheit: <span className="text-paper">{card.past}</span>
          </span>
        </span>
      </span>
    </button>
  );
}

export function GrammarLesson() {
  const [text, setText] = useState("");
  const fb = useFeedback("grammar");
  return (
    <div className="fade-in">
      <div className="px-5 pt-5">
        <div className="flex h-11 items-center justify-between">
          <RoundLink href="/grammatik" label="Zum Lernpfad" icon="back" />
          <span className="font-serif text-[20px] italic">Phase 1 · Grundlagen</span>
          <span className="w-11" />
        </div>

        <div className="mt-6 text-center">
          <p className="mb-1.5 text-[14px] text-moss">
            Thema 2 von 12 · <Highlight>Stufe {L.stage} von 3</Highlight>
          </p>
          <h1 className="text-[58px] leading-none">
            ser <span className="text-[40px] italic text-sage">und</span> estar
          </h1>
          <div className="mt-3 space-y-2 text-[16px]">
            {L.explanation.map((p, i) => (
              <p key={i}>{md(p)}</p>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          {CARDS.map((c) => (
            <FlipCard key={c.w} card={c} />
          ))}
        </div>
        <p className="mt-2 text-center text-[12px] text-sage">Tippe auf eine Karte, um sie umzudrehen.</p>
      </div>

      <section className="mx-3 mt-3.5 rounded-[34px] bg-paper px-5 py-5">
        <h2 className="text-[28px] italic">Beispiele</h2>
        <ul>
          {L.examples.map((e, i) => (
            <li key={i} className={i < L.examples.length - 1 ? "flex items-center gap-3.5 border-b border-line py-3" : "flex items-center gap-3.5 py-3"}>
              <Orb tone={e.why.includes("ser") ? "blue" : "lime"} size={34} />
              <span className="flex-1">
                <span className="block font-serif text-[21px] leading-tight">{e.es}</span>
                <span className="block text-[12px] text-sage">{e.de}</span>
              </span>
              <span className="text-right text-[12px] font-semibold text-sage">{e.why.split(" → ")[0]}</span>
            </li>
          ))}
        </ul>

        <h2 className="mb-2 mt-4 text-[28px] italic">Aus deinem Text</h2>
        {L.fromText.map((f) => (
          <Link key={f.es} href="/lesen/una-manana-en-el-cafe" className="mb-2 block rounded-[20px] bg-mist px-4 py-3">
            <span className="block font-serif text-[19px] leading-snug">„{f.es}“</span>
            <span className="block text-[12px] text-sage">{f.why}</span>
          </Link>
        ))}
      </section>

      <section className="mx-3 mt-3 rounded-[34px] bg-forest px-5 py-5 text-paper">
        <h2 className="text-[28px] italic text-lime">Jetzt du</h2>
        <label htmlFor="task" className="mb-3 mt-1 block text-[15px]">
          {L.task}
        </label>
        <textarea
          id="task"
          rows={3}
          lang="es"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Mi lugar favorito …"
          className="w-full resize-none rounded-[20px] bg-paper px-4 py-3.5 font-serif text-[20px] leading-snug text-forest outline-none focus:ring-2 focus:ring-lime"
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[13px] text-[#c9d6cd]">2–3 Sätze reichen.</span>
          <Button onClick={() => fb.run({ task: L.task, answer: text, focus: "Ser und Estar" })} disabled={!text.trim() || fb.busy}>
            {fb.busy ? "Einen Moment …" : "Feedback holen →"}
          </Button>
        </div>
        <FeedbackError error={fb.error} />
        {fb.result && (
          <div className="mt-4 rounded-[26px] bg-paper p-4 text-forest">
            <FeedbackPanel answer={text} result={fb.result} />
          </div>
        )}
      </section>

      <details className="mx-5 mt-3.5">
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold">Später: Stufe 2 und 3</summary>
        <p className="text-[14px] text-moss">{L.later}</p>
      </details>
    </div>
  );
}
