"use client";

import { useState } from "react";
import { cx, RoundLink, Sheet, SheetTitle } from "@/components/ui";
import { mistakeProfile, reviewStats } from "@/lib/sample-data";
import { DEFAULT_INTERVALS } from "@/lib/srs";

const trendText = { weniger: "wird seltener", gleich: "unverändert", mehr: "kommt öfter vor" };

export function ProgressView() {
  const max = Math.max(...mistakeProfile.map((m) => m.count));
  const [intervals, setIntervals] = useState(DEFAULT_INTERVALS);
  const [share, setShare] = useState(1);

  return (
    <div className="fade-in">
      <div className="px-5 pt-5">
        <div className="flex h-11 items-center justify-between">
          <RoundLink href="/" label="Zurück zu Heute" icon="back" />
          <span className="font-serif text-[20px] italic">Tu progreso</span>
          <span className="w-11" />
        </div>
        <div className="mt-6 text-center">
          <p className="text-[14px] text-moss">Aktiver Wortschatz</p>
          <p className="font-serif text-[72px] leading-none">
            {reviewStats.solid}
            <span className="text-[28px] text-sage"> Wörter</span>
          </p>
          <p className="mt-1 text-[14px] text-moss">
            <span className="rounded-full bg-lime px-2.5 py-0.5 font-semibold text-forest">+12 ↗</span> in den letzten 30 Tagen
          </p>
        </div>
      </div>

      <Sheet className="mt-6">
        <SheetTitle aside="letzte 30 Tage">Deine Fehler</SheetTitle>
        <p className="mb-2 text-[13px] text-sage">Diese Themen fließen automatisch in Wiederholungen und Lesetexte ein.</p>
        <ul>
          {mistakeProfile.map((m, i) => (
            <li key={m.label} className={cx("py-3", i < mistakeProfile.length - 1 && "border-b border-line")}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-semibold">{m.label}</p>
                <p className="font-serif text-[22px] leading-none">{m.count}×</p>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-mist">
                <div className={cx("h-2 rounded-full", i === 0 ? "bg-gradient-to-r from-[#b9dc86] to-lime-strong" : "bg-[#b8c6bd]")} style={{ width: `${(m.count / max) * 100}%` }} />
              </div>
              <p className="mt-1 text-[12px] text-sage">
                {m.category} · {trendText[m.trend]} · z. B. {m.example}
              </p>
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet className="mt-3">
        <SheetTitle>Einstellungen</SheetTitle>
        <p className="mt-2 text-[14px] font-semibold">Wiederholungsabstände (Tage)</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {intervals.map((d, i) => (
            <label key={i} className="flex items-center gap-1.5 rounded-full bg-mist py-1 pl-3 pr-1 text-[13px] text-sage">
              Stufe {i + 1}
              <input
                type="number"
                min={1}
                max={365}
                value={d}
                onChange={(e) => setIntervals((arr) => arr.map((x, j) => (j === i ? Math.max(1, Number(e.target.value) || 1) : x)))}
                className="h-8 w-14 rounded-full bg-paper text-center text-[16px] font-semibold text-forest outline-none focus:ring-2 focus:ring-forest"
              />
            </label>
          ))}
        </div>

        <p className="mt-5 text-[14px] font-semibold">Spanisch in Erklärungen</p>
        <div role="radiogroup" aria-label="Spanisch-Anteil" className="mt-2 grid grid-cols-3 rounded-full bg-mist p-1">
          {["wenig", "gemischt", "viel"].map((l, i) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={share === i}
              onClick={() => setShare(i)}
              className={cx("min-h-10 rounded-full text-[14px] font-semibold", share === i ? "bg-white shadow-[0_2px_8px_#1e3a2614]" : "text-sage")}
            >
              {l}
            </button>
          ))}
        </div>

        <p className="mt-5 text-[14px] font-semibold">Sprachvariante</p>
        <p className="text-[13px] text-sage">Lateinamerika als Basis, Spanien wird gekennzeichnet. vosotros wird gezeigt, aber nicht abgefragt.</p>
        <p className="mt-4 rounded-2xl bg-mist px-3.5 py-2.5 text-[12px] text-moss">Einstellungen werden ab Schritt 3 gespeichert.</p>
      </Sheet>
    </div>
  );
}
