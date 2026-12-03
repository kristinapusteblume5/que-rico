"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BottomSheet, ButtonLink, cx, Highlight, Icon, Orb, Sheet, SheetTitle } from "@/components/ui";
import { allVocab, dueToday, packLearned, todaysNewWords } from "@/lib/learning";
import { stateOf } from "@/lib/progress";
import { collection, packs, verbs } from "@/lib/sample-data";
import { useProgress } from "@/lib/store";
import { speak } from "@/lib/speak";
import type { Vocab } from "@/lib/types";
import { VerbCard } from "./verb-card";

type Filter = "alle" | "neu" | "lernen" | "sicher";
const filters: [Filter, string][] = [
  ["alle", "Alle"],
  ["neu", "Neu"],
  ["lernen", "Im Lernen"],
  ["sicher", "Sicher"],
];

const stageName = (stage: number, isNew: boolean): Exclude<Filter, "alle"> => (isNew ? "neu" : stage < 4 ? "lernen" : "sicher");
const stageLabel = { neu: "neu", lernen: "im Lernen", sicher: "sicher" };
const stageTone = { neu: "lime", lernen: "green", sicher: "blue" } as const;

const strip = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function VocabView() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("alle");
  // Aus dem Lesetext: /vokabeln?verb=sentir öffnet direkt die Verbkarte
  const param = useSearchParams().get("verb");
  const initial = param && verbs[param] ? param : null;
  const [open, setOpen] = useState<Vocab | null>(() => (initial ? collection.find((c) => c.verb === initial) ?? null : null));
  const [verbOnly, setVerbOnly] = useState<string | null>(() => (initial && !collection.some((c) => c.verb === initial) ? initial : null));

  const { progress, update } = useProgress();
  const words = useMemo(() => allVocab(progress), [progress]);
  const stageOf = (v: Vocab) => {
    const s = stateOf(progress, v);
    return stageName(s.stage, s.isNew);
  };
  const due = dueToday(progress).length;
  const fresh = todaysNewWords(progress).filter((v) => !progress.srs[v.id]).length;
  const counts = { neu: 0, lernen: 0, sicher: 0 };
  words.forEach((v) => counts[stageOf(v)]++);
  const list = words.filter((v) => (filter === "alle" || stageOf(v) === filter) && (!q || strip(v.es + " " + v.de).includes(strip(q))));

  const verb = open?.verb ? verbs[open.verb] : verbOnly ? verbs[verbOnly] : undefined;

  return (
    <div className="fade-in">
      <header className="px-5 pt-8 text-center">
        <p className="font-serif text-[20px] italic">Tu colección</p>
        <h1 className="text-[56px] leading-none">Vokabeln</h1>
      </header>

      <section className="mx-5 mt-6 rounded-[32px] bg-forest p-5 text-paper">
        <p className="text-[13px] text-[#c9d6cd]">Heute fällig</p>
        <p className="font-serif text-[64px] leading-none text-lime">{due + fresh}</p>
        <p className="mt-1 text-[14px] text-[#c9d6cd]">
          {due + fresh === 0
            ? "Alles erledigt – morgen geht’s weiter."
            : `${due} zum Wiederholen, ${fresh} neue – gemischt: verstehen, selbst eingeben, Lücken, Verbformen, eigene Sätze.`}
        </p>
        {due + fresh > 0 && (
          <ButtonLink href="/vokabeln/wiederholen" className="mt-4 w-full">
            Wiederholung starten →
          </ButtonLink>
        )}
      </section>

      <div className="mx-5 mt-3 grid grid-cols-3 gap-2.5">
        {[
          ["Neu", counts.neu],
          ["Im Lernen", counts.lernen],
          ["Sicher", counts.sicher],
        ].map(([l, n]) => (
          <div key={l} className="rounded-[20px] bg-paper px-3.5 py-2.5">
            <p className="text-[11px] font-bold text-sage">{l}</p>
            <p className="font-serif text-[26px] leading-tight">{n}</p>
          </div>
        ))}
      </div>

      <div className="mx-5 mt-7 flex items-baseline justify-between">
        <h2 className="text-[28px] italic">Vokabelpakete</h2>
        <span className="text-[13px] text-sage">nach Themen</span>
      </div>
      <ul className="mt-2 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2">
        {packs.map((p) => (
          <li key={p.id} className="w-[200px] shrink-0 snap-start">
            <Link href={`/vokabeln/pakete/${p.id}`} className="relative block h-[176px] overflow-hidden rounded-[28px] bg-paper p-4">
              <span className="absolute -right-6 -top-6 opacity-90">
                <Orb tone={p.tone} size={90} />
              </span>
              <span className="relative block text-[12px] font-semibold text-sage">{p.theme}</span>
              <span className="relative mt-8 block font-serif text-[28px] leading-none">{p.title}</span>
              <span className="relative block font-serif text-[16px] italic text-sage">{p.titleDe}</span>
              <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[12px] text-sage">
                <span>
                  {p.words.length} Wörter · {p.level}
                </span>
                {progress.packs[p.id] ? (
                  <span className="rounded-full bg-lime px-2 py-0.5 font-semibold text-forest">
                    {packLearned(progress, p)}/{p.words.length}
                  </span>
                ) : (
                  <Icon name="chevron" size={16} />
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Sheet className="mt-5">
        <SheetTitle aside={`${words.length} Einträge`}>Sammlung</SheetTitle>
        <label className="relative mt-2 block">
          <span className="sr-only">Suchen</span>
          <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sage" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Spanisch oder Deutsch suchen"
            className="h-12 w-full rounded-full bg-mist pl-11 pr-4 text-[16px] outline-none focus:ring-2 focus:ring-forest"
          />
        </label>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {filters.map(([id, l]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={cx("min-h-9 shrink-0 rounded-full px-4 text-[13px] font-semibold", filter === id ? "bg-lime-grad" : "bg-mist text-sage")}
            >
              {l}
            </button>
          ))}
        </div>

        <ul className="mt-1">
          {list.map((v, i) => {
            const st = stageOf(v);
            return (
              <li key={v.id} className={i < list.length - 1 ? "border-b border-line" : ""}>
                <button type="button" onClick={() => setOpen(v)} className="flex w-full items-center gap-3.5 py-3 text-left">
                  <Orb tone={stageTone[st]} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-[21px] leading-tight">{v.es}</span>
                    <span className="block truncate text-[13px] text-sage">{v.de}</span>
                  </span>
                  <span className="text-right text-[12px] text-sage">
                    {stageLabel[st]}
                    {v.region && v.region !== "both" && <span className="block">{v.region === "es" ? "Spanien" : "LatAm"}</span>}
                  </span>
                </button>
              </li>
            );
          })}
          {list.length === 0 && <li className="py-6 text-center text-[14px] text-sage">Nichts gefunden.</li>}
        </ul>
      </Sheet>

      <BottomSheet
        open={!!open || !!verbOnly}
        onClose={() => {
          setOpen(null);
          setVerbOnly(null);
        }}
        label={open ? `Vokabel: ${open.es}` : "Verbkarte"}
      >
        {open && (
          <>
            <div className="flex items-center gap-3 pr-12">
              <h2 className="text-[40px] leading-none">{open.es}</h2>
              <button type="button" aria-label="Aussprache anhören" onClick={() => speak(open.es.replace(/^(el|la) /, ""), { speed: 0.9 })} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest text-lime">
                <Icon name="sound" size={17} stroke={1.9} />
              </button>
            </div>
            <p className="mb-3 mt-1.5">
              <Highlight>{open.de}</Highlight> <span className="text-[13px] text-sage">· {open.pos} · {stageLabel[stageOf(open)]}</span>
            </p>
            {open.regionNote && <p className="mb-3 text-[13px] text-moss">{open.regionNote}</p>}
            <div className="rounded-[20px] bg-mist px-4 py-3">
              <p className="font-serif text-[20px] leading-snug">{open.exampleEs}</p>
              <p className="text-[13px] text-sage">{open.exampleDe}</p>
            </div>
            {open.more && <p className="mt-3 text-[14px] text-moss">Auch: {open.more.join(" · ")}</p>}
            {open.sourceText && <p className="mt-2 text-[12px] text-sage">Aus: {open.sourceText}</p>}
            {open.id.startsWith("tok:") && (
              <button
                type="button"
                onClick={() => {
                  const id = open.id;
                  update((p) => ({ ...p, added: p.added.filter((v) => v.id !== id) }));
                  setOpen(null);
                }}
                className="mt-3 min-h-10 text-[13px] font-semibold text-clay-ink"
              >
                Aus der Sammlung entfernen
              </button>
            )}
          </>
        )}
        {verb && <div className={open ? "mt-4" : "pr-12"}><VerbCard verb={verb} /></div>}
      </BottomSheet>
    </div>
  );
}
