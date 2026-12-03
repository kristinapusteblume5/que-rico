"use client";

import { useState } from "react";
import { Button, cx, Highlight, Icon, Orb, RoundLink, Sheet, SheetTitle } from "@/components/ui";
import type { VocabPack } from "@/lib/sample-data";
import { packLearned, packVocab } from "@/lib/learning";
import { dayKey } from "@/lib/progress";
import { speak } from "@/lib/speak";
import { useProgress } from "@/lib/store";

const PACES = [2, 3, 5];

/** Ein Vokabelpaket: Szene als Zusammenhang, Wortliste, Lerntempo. */
export function PackView({ pack }: { pack: VocabPack }) {
  const [showDe, setShowDe] = useState(false);
  const { progress, update } = useProgress();
  const state = progress.packs[pack.id];
  const active = !!state;
  const [paceDraft, setPaceDraft] = useState(2);
  const pace = state?.pace ?? paceDraft;
  const learned = packLearned(progress, pack);
  const learnedIds = new Set(packVocab(pack).filter((v) => progress.srs[v.id]).map((v) => v.id));
  const setPace = (n: number) =>
    active ? update((p) => ({ ...p, packs: { ...p.packs, [pack.id]: { ...p.packs[pack.id], pace: n } } })) : setPaceDraft(n);
  const toggle = () =>
    update((p) => {
      const packs = { ...p.packs };
      if (packs[pack.id]) delete packs[pack.id];
      else packs[pack.id] = { pace, since: dayKey() };
      return { ...p, packs };
    });

  return (
    <div className="fade-in">
      <div className="px-5 pt-5">
        <div className="flex h-11 items-center justify-between">
          <RoundLink href="/vokabeln" label="Zurück zu den Vokabeln" icon="back" />
          <span className="font-serif text-[20px] italic">Vokabelpaket</span>
          <span className="rounded-full bg-paper px-2.5 py-1 text-[12px] font-semibold">{pack.level}</span>
        </div>
        <div className="mt-6 text-center">
          <p className="text-[14px] text-moss">
            {pack.theme} · <Highlight>{pack.words.length} Wörter</Highlight>
          </p>
          <h1 className="mt-1.5 text-[56px] leading-none">{pack.title}</h1>
          <p className="mt-1 font-serif text-[20px] italic text-sage">{pack.titleDe}</p>
        </div>
      </div>

      {/* Szene: die Wörter im Zusammenhang */}
      <section className="mx-5 mt-5 rounded-[32px] bg-forest p-5 text-paper">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-bold text-[#c9d6cd]">Im Zusammenhang</p>
          <button type="button" onClick={() => speak(pack.scene)} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-lime px-3 text-[13px] font-semibold text-forest">
            <Icon name="play" size={12} /> Anhören
          </button>
        </div>
        <p className="mt-2 font-serif text-[21px] leading-snug">{pack.scene}</p>
        <button type="button" onClick={() => setShowDe((v) => !v)} aria-expanded={showDe} className="mt-2 min-h-9 text-[13px] font-semibold text-lime">
          {showDe ? "Übersetzung ausblenden" : "Übersetzung zeigen"}
        </button>
        {showDe && <p className="fade-in text-[14px] text-[#c9d6cd]">{pack.sceneDe}</p>}
      </section>

      {/* Lernen */}
      <Sheet className="mt-3 rounded-[28px]">
        {active ? (
          <>
            <div className="flex items-baseline justify-between">
              <p className="font-serif text-[24px]">Läuft</p>
              <span className="text-[13px] text-sage">
                {learned} von {pack.words.length} gelernt
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-mist">
              <div className="h-2 rounded-full bg-gradient-to-r from-[#b9dc86] to-lime-strong" style={{ width: `${(learned / pack.words.length) * 100}%` }} />
            </div>
          </>
        ) : (
          <p className="font-serif text-[24px]">Dieses Paket lernen</p>
        )}
        <p className="mt-3 text-[14px] text-moss">Neue Wörter pro Tag aus diesem Paket – sie kommen zu den Wörtern aus deinen Lesetexten dazu:</p>
        <div role="radiogroup" aria-label="Tempo" className="mt-2 grid grid-cols-3 rounded-full bg-mist p-1">
          {PACES.map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={pace === p}
              onClick={() => setPace(p)}
              className={cx("min-h-10 rounded-full text-[14px] font-semibold", pace === p ? "bg-white shadow-[0_2px_8px_#1e3a2614]" : "text-sage")}
            >
              {p} pro Tag
            </button>
          ))}
        </div>
        <Button variant={active ? "quiet" : "lime"} onClick={toggle} className="mt-4 w-full">
          {active ? "Paket pausieren" : "Paket starten →"}
        </Button>
        {active && learned < pack.words.length && <p className="mt-2 text-center text-[12px] text-sage">Die Wörter kommen ab heute in deine tägliche Wiederholung.</p>}
      </Sheet>

      {/* Wörter */}
      <Sheet className="mt-3">
        <SheetTitle aside="tippen zum Anhören">Die Wörter</SheetTitle>
        <ul>
          {pack.words.map((w, i) => (
            <li key={w.es} className={i < pack.words.length - 1 ? "border-b border-line" : ""}>
              <button type="button" onClick={() => speak(w.ex, { rate: 0.85 })} className="flex w-full items-start gap-3.5 py-3 text-left">
                <span className="mt-1">
                  <Orb tone={learnedIds.has(`pack:${pack.id}:${i}`) ? "green" : pack.tone} size={30} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-[21px] leading-tight">{w.es}</span>
                    <span className="shrink-0 text-[12px] text-sage">{learnedIds.has(`pack:${pack.id}:${i}`) ? "gelernt" : w.pos}</span>
                  </span>
                  <span className="block text-[14px] font-semibold">{w.de}</span>
                  <span className="mt-0.5 block font-serif text-[17px] leading-snug text-moss">{w.ex}</span>
                  <span className="block text-[12px] text-sage">{w.exDe}</span>
                  {w.note && <span className="mt-1 inline-block rounded-full border border-fog px-2 py-0.5 text-[12px] text-moss">{w.note}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Sheet>
    </div>
  );
}
