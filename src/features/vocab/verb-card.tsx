"use client";

import { useState } from "react";
import { Icon } from "@/components/ui";
import { speak } from "@/lib/speak";
import type { VerbForms } from "@/lib/types";

/** Verbkarte: Präsens immer, weitere Zeitformen aufklappbar und passend zum Niveau. */
export function VerbCard({ verb, level = "B1" }: { verb: VerbForms; level?: "A2" | "B1" | "B2" }) {
  const [more, setMore] = useState(false);
  const order = { A2: 1, B1: 2, B2: 3 };
  const visible = verb.more.filter((m) => order[m.level] <= order[level]);
  const later = verb.more.filter((m) => order[m.level] > order[level]);

  return (
    <div className="rounded-[24px] bg-mist p-4">
      <div className="flex items-baseline justify-between gap-2">
        <p className="font-serif text-[28px] leading-none">{verb.infinitive}</p>
        <span className="text-[13px] text-sage">{verb.de}</span>
      </div>
      <p className="mt-1 text-[13px] text-moss">{verb.irregular}</p>

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
        {verb.presente.map(([p, f]) => (
          <div key={p} className="flex items-baseline justify-between gap-2 border-b border-fog/70 pb-1">
            <dt className="text-[12px] text-sage">
              {p}
              {p === "vosotros" && <span className="ml-1 text-[11px]">(Spanien)</span>}
            </dt>
            <dd className="font-serif text-[19px]">{f}</dd>
          </div>
        ))}
      </dl>

      <button type="button" onClick={() => speak(verb.presente.map(([, f]) => f).join(", "), { speed: 0.85 })} className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-paper px-3.5 text-[13px] font-semibold">
        <Icon name="sound" size={16} /> Anhören
      </button>

      <p className="mt-3 font-serif text-[18px] leading-snug">{verb.example.es}</p>
      <p className="text-[13px] text-sage">{verb.example.de}</p>

      <button type="button" aria-expanded={more} onClick={() => setMore(!more)} className="mt-3 flex min-h-10 w-full items-center justify-between rounded-full bg-paper px-4 text-[14px] font-semibold">
        Weitere Zeitformen
        <Icon name="chevron" size={16} className={more ? "rotate-90 transition-transform" : "transition-transform"} />
      </button>
      {more && (
        <ul className="fade-in mt-2 space-y-1">
          {visible.map((m) => (
            <li key={m.tense} className="flex justify-between gap-3 text-[14px]">
              <span className="text-sage">{m.tense}</span>
              <span className="font-semibold">{m.form}</span>
            </li>
          ))}
          {later.length > 0 && <li className="pt-1 text-[12px] text-sage">Später dazu: {later.map((m) => m.tense).join(", ")}</li>}
        </ul>
      )}
    </div>
  );
}
