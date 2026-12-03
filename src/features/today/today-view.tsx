"use client";

import Link from "next/link";
import { useState } from "react";
import { Hills } from "@/components/hills";
import { cx, Icon, Orb, RoundLink, Sheet, SheetTitle } from "@/components/ui";
import { reviewStats, todayArticle, user, weekDays } from "@/lib/sample-data";

type Step = {
  title: string;
  detail: string;
  value: string;
  unit: string;
  href: string;
  tone: "lime" | "green" | "blue" | "clay";
  minutes: number;
  done?: boolean;
  short: boolean;
};

const steps: Step[] = [
  { title: "Neue Wörter", detail: "mudarse, la propina, oler a …", value: "5 / 5", unit: "erledigt", href: "/vokabeln", tone: "green", minutes: 2, done: true, short: false },
  { title: "Wiederholen", detail: "als Nächstes", value: String(reviewStats.due), unit: "fällig", href: "/vokabeln/wiederholen", tone: "lime", minutes: 4, short: true },
  { title: "Lesen & hören", detail: todayArticle.title, value: "3", unit: "Min.", href: `/lesen/${todayArticle.slug}`, tone: "green", minutes: 3, short: true },
  { title: "Ser und Estar", detail: "Grammatik · Stufe 1", value: "3", unit: "Min.", href: "/grammatik/ser-estar", tone: "blue", minutes: 3, short: false },
  { title: "Selbst sprechen", detail: "Dein Lieblingscafé", value: "3", unit: "Min.", href: "/sprechen", tone: "clay", minutes: 3, short: true },
];

export function TodayView() {
  const [mode, setMode] = useState<"short" | "full">("full");
  const visible = steps.filter((s) => mode === "full" || s.short);
  const left = visible.filter((s) => !s.done).reduce((a, s) => a + s.minutes, 0);

  return (
    <div className="fade-in">
      <div className="relative px-5 pt-5 text-center">
        <div className="absolute right-5 top-5">
          <RoundLink href="/fortschritt" label="Fortschritt und Einstellungen" icon="user" />
        </div>
        <h1 className="pt-12 text-[64px] leading-none">
          Hola, <span className="italic">{user.name}</span>
        </h1>
      </div>

      <Link href={`/lesen/${todayArticle.slug}`} className="relative mx-5 mt-5 block h-[210px] overflow-hidden rounded-[32px] bg-gradient-to-b from-[#e3ebe9] to-[#d3dde3]">
        <Hills className="absolute inset-0 h-full w-full" />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/85 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold backdrop-blur">
          <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-forest text-lime">
            <Icon name="play" size={13} />
          </span>
          El café de la esquina · 3 Min.
        </span>
      </Link>

      <Sheet className="mt-[18px]">
        <SheetTitle aside={left ? `noch ${left} Min.` : "geschafft"}>Deine Lektion</SheetTitle>
        <div role="radiogroup" aria-label="Länge der Lektion" className="my-2.5 grid grid-cols-2 rounded-full bg-mist p-1">
          {(
            [
              ["short", "Kurz · 5 Min."],
              ["full", "Komplett · 15 Min."],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={mode === id}
              onClick={() => setMode(id)}
              className={cx("min-h-10 rounded-full text-[14px] font-semibold transition-colors", mode === id ? "bg-white text-forest shadow-[0_2px_8px_#1e3a2614]" : "text-sage")}
            >
              {label}
            </button>
          ))}
        </div>
        <ul>
          {visible.map((s, i) => (
            <li key={s.title}>
              <Link href={s.href} className={cx("flex items-center gap-3.5 py-3", i < visible.length - 1 && "border-b border-line")}>
                <Orb tone={s.tone} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] font-semibold">{s.title}</span>
                  <span className="block truncate text-[12px] text-sage">{s.detail}</span>
                </span>
                <span className="text-right">
                  <span className="block font-serif text-[22px] leading-tight">{s.value}</span>
                  <span className="block text-[12px] text-sage">{s.unit}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet className="mt-3 rounded-[28px]">
        <p className="text-[12px] font-bold text-sage">Dein Fokus</p>
        <p className="font-serif text-[24px] leading-tight">Ser und Estar</p>
        <p className="mt-1.5 text-[14px] text-moss">
          Bei Ortsangaben rutscht dir noch oft <em>ser</em> durch. Heute steckt es im Text und in deiner Sprechaufgabe.
        </p>
      </Sheet>

      <Sheet className="mt-3 rounded-[28px] py-4">
        <div className="mb-2.5 flex items-baseline justify-between">
          <p className="text-[12px] font-bold text-sage">Diese Woche</p>
          <span className="text-[12px] text-sage">{weekDays.filter((d) => d.done).length} Lerntage</span>
        </div>
        <div className="flex justify-between">
          {weekDays.map((d, i) => (
            <span
              key={i}
              className={cx(
                "grid h-9 w-9 place-items-center rounded-full text-[12px] font-bold",
                d.today ? "bg-lime ring-[1.5px] ring-forest ring-offset-2 ring-offset-paper" : d.done ? "bg-leaf" : "border border-line font-semibold text-sage",
              )}
            >
              {d.d}
            </span>
          ))}
        </div>
      </Sheet>
    </div>
  );
}
