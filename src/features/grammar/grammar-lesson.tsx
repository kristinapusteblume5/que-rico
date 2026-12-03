"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink, Highlight, Orb, RoundLink } from "@/components/ui";
import { serEstarLesson as L } from "@/lib/sample-data";

const md = (s: string) =>
  s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
    p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : p,
  );

export function GrammarLesson() {
  const [text, setText] = useState("");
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
          {[
            { w: "ser", tone: "blue" as const, items: ["Identität", "Herkunft", "Beruf", "Charakter", "Beziehung"] },
            { w: "estar", tone: "lime" as const, items: ["Zustand", "Gefühl", "Ort – auch bei Dingen, die sich nie bewegen"] },
          ].map((c) => (
            <section key={c.w} className="relative overflow-hidden rounded-[28px] bg-paper p-4">
              <span className="absolute -right-5 -top-5 opacity-90">
                <Orb tone={c.tone} size={80} />
              </span>
              <p className="relative font-serif text-[34px] leading-none">{c.w}</p>
              <ul className="relative mt-2 text-[14px] leading-[1.7]">
                {c.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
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
          <ButtonLink href="/sprechen">Feedback holen →</ButtonLink>
        </div>
      </section>

      <details className="mx-5 mt-3.5">
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold">Später: Stufe 2 und 3</summary>
        <p className="text-[14px] text-moss">{L.later}</p>
      </details>
    </div>
  );
}
