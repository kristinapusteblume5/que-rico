"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink, Highlight, Icon, Orb, RoundLink } from "@/components/ui";
import { FeedbackError, FeedbackPanel, useFeedback } from "@/features/practice/feedback-panel";
import type { GrammarLesson as Lesson, LessonCard } from "@/lib/grammar-lessons";
import { completeLesson, grammarLevel } from "@/lib/progress";
import { grammarTopics } from "@/lib/sample-data";
import { useProgress } from "@/lib/store";

const md = (s: string) =>
  s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
    p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : p,
  );

/** Wendekarte: vorne „wann?“, hinten die Formen. */
function FlipCard({ card }: { card: LessonCard }) {
  const [flipped, setFlipped] = useState(false);
  const face = "absolute inset-0 overflow-hidden rounded-[28px] p-4 [backface-visibility:hidden]";
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${card.front}: ${flipped ? "Vorderseite zeigen" : "Formen zeigen"}`}
      className="relative h-[310px] w-full text-left [perspective:900px]"
    >
      <span
        className="absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "none" }}
      >
        <span className={`${face} bg-paper`}>
          <span className="absolute -right-5 -top-5 opacity-90">
            <Orb tone={card.tone} size={80} />
          </span>
          <span className="relative block pr-8 font-serif text-[28px] leading-[1.05]">{card.front}</span>
          <span className="relative mt-2.5 block text-[14px] leading-[1.6]">
            {card.items.map((x) => (
              <span key={x} className="block">
                {x}
              </span>
            ))}
          </span>
          <span className="absolute bottom-3.5 right-4 text-[12px] font-semibold text-sage">↻ Formen</span>
        </span>
        <span className={`${face} bg-forest text-paper [transform:rotateY(180deg)]`}>
          <span className="block font-serif text-[20px] leading-tight text-lime">{card.back}</span>
          <span className="mt-2 block space-y-0.5">
            {card.rows.map(([a, b]) => (
              <span key={a} className="flex items-baseline justify-between gap-2">
                <span className="shrink-0 text-[11px] text-[#c9d6cd]">{a}</span>
                <span className="text-right font-serif text-[16px] leading-tight">{b}</span>
              </span>
            ))}
          </span>
          {card.note && <span className="mt-2 block border-t border-white/15 pt-1.5 text-[11px] leading-snug text-[#c9d6cd]">{card.note}</span>}
        </span>
      </span>
    </button>
  );
}

export function GrammarLesson({ lesson: L }: { lesson: Lesson }) {
  const [text, setText] = useState("");
  const fb = useFeedback("grammar");
  const { progress, update } = useProgress();
  const level = grammarLevel(progress, L.id);
  const phase1 = grammarTopics.filter((t) => t.phase === 1);
  const idx = phase1.findIndex((t) => t.id === L.id);
  const next = phase1[idx + 1];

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
            Thema {idx + 1} von {phase1.length} · <Highlight>{level ? `Stufe ${level} von 3` : "neu"}</Highlight>
          </p>
          <h1 className="text-[52px] leading-none">{L.title}</h1>
          <div className="mt-3 space-y-2 text-left text-[16px]">
            {L.explanation.map((p, i) => (
              <p key={i}>{md(p)}</p>
            ))}
          </div>
        </div>

        <div className={L.cards.length > 1 ? "mt-6 grid grid-cols-2 gap-2.5" : "mt-6"}>
          {L.cards.map((c) => (
            <FlipCard key={c.front} card={c} />
          ))}
        </div>
        <p className="mt-2 text-center text-[12px] text-sage">Tippe auf eine Karte, um sie umzudrehen.</p>
      </div>

      <section className="mx-3 mt-3.5 rounded-[34px] bg-paper px-5 py-5">
        <h2 className="text-[28px] italic">Beispiele</h2>
        <ul>
          {L.examples.map((e, i) => (
            <li key={i} className={i < L.examples.length - 1 ? "flex items-center gap-3.5 border-b border-line py-3" : "flex items-center gap-3.5 py-3"}>
              <Orb tone={i % 2 ? "lime" : "blue"} size={34} />
              <span className="flex-1">
                <span className="block font-serif text-[21px] leading-tight">{e.es}</span>
                <span className="block text-[12px] text-sage">{e.de}</span>
              </span>
              <span className="max-w-[90px] text-right text-[12px] font-semibold text-sage">{e.tag}</span>
            </li>
          ))}
        </ul>

        {L.fromText.length > 0 && (
          <>
            <h2 className="mb-2 mt-4 text-[28px] italic">Aus deinen Texten</h2>
            {L.fromText.map((f) => (
              <Link key={f.es} href={`/lesen/${f.slug}`} className="mb-2 block rounded-[20px] bg-mist px-4 py-3">
                <span className="block font-serif text-[19px] leading-snug">„{f.es}“</span>
                <span className="block text-[12px] text-sage">{f.why}</span>
              </Link>
            ))}
          </>
        )}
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
          placeholder="Escribe aquí …"
          className="w-full resize-none rounded-[20px] bg-paper px-4 py-3.5 font-serif text-[20px] leading-snug text-forest outline-none focus:ring-2 focus:ring-lime"
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[13px] text-[#c9d6cd]">2–4 Sätze reichen.</span>
          <Button onClick={() => fb.run({ task: L.task, answer: text, focus: L.title })} disabled={!text.trim() || fb.busy}>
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

      <section className="mx-3 mt-3 rounded-[28px] bg-paper px-5 py-5">
        {level ? (
          <p className="flex items-center gap-2 font-semibold">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-leaf">
              <Icon name="check" size={15} stroke={2.4} />
            </span>
            Abgeschlossen – Stufe {level}
          </p>
        ) : (
          <>
            <p className="text-[14px] text-moss">Verstanden und einmal angewendet? Dann schließ die Lektion ab – du musst nicht alle Ausnahmen kennen.</p>
            <Button onClick={() => update((p) => completeLesson(p, L.id))} className="mt-3 w-full">
              Lektion abschließen ✓
            </Button>
          </>
        )}
        {next && (
          <ButtonLink href={`/grammatik/${next.id}`} variant="quiet" className="mt-3 w-full">
            Nächstes Thema: {next.title} →
          </ButtonLink>
        )}
      </section>

      <details className="mx-5 mt-3.5">
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold">Später: Stufe 2 und 3</summary>
        <p className="text-[14px] text-moss">{L.later}</p>
      </details>
    </div>
  );
}
