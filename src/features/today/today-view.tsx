"use client";

import Link from "next/link";
import { useState } from "react";
import { Hills } from "@/components/hills";
import { cx, Icon, Orb, RoundLink, Sheet, SheetTitle } from "@/components/ui";
import { articleHref, dueToday, todaysArticle, todaysNewWords } from "@/lib/learning";
import { dayKey, mistakeStats, week } from "@/lib/progress";
import { user } from "@/lib/sample-data";
import { useProgress } from "@/lib/store";

type Step = {
  title: string;
  detail: string;
  value: string;
  unit: string;
  href: string;
  tone: "lime" | "green" | "blue" | "clay";
  minutes: number;
  done: boolean;
  short: boolean;
};

export function TodayView() {
  const [mode, setMode] = useState<"short" | "full">("full");
  const { progress, ready } = useProgress();
  const todayLog = progress.log[dayKey()] ?? [];
  const article = todaysArticle(progress);
  const fresh = todaysNewWords(progress);
  const freshDone = fresh.filter((v) => progress.srs[v.id]).length;
  const due = dueToday(progress).length;
  // Das Datum erst nach dem Laden auf dem Gerät auswerten (sonst passt die vorgerenderte Seite nicht)
  const focus = mistakeStats(progress)[0];
  const days = week(progress).map((d) => (ready ? d : { ...d, today: false, done: false }));
  const steps: Step[] = [
    {
      title: "Neue Wörter",
      detail: fresh.slice(0, 3).map((v) => v.es).join(", ") + (fresh.length > 3 ? " …" : ""),
      value: `${freshDone} / ${fresh.length}`,
      unit: freshDone === fresh.length ? "erledigt" : "gelernt",
      href: "/vokabeln/wiederholen",
      tone: "green",
      minutes: 2,
      done: fresh.length > 0 && freshDone === fresh.length,
      short: false,
    },
    {
      title: "Wiederholen",
      detail: due ? "als Nächstes" : "alles wiederholt",
      value: String(due),
      unit: "fällig",
      href: "/vokabeln/wiederholen",
      tone: "lime",
      minutes: 4,
      done: due === 0,
      short: true,
    },
    {
      title: "Lesen & hören",
      detail: article.title,
      value: progress.read[article.slug] ? "✓" : String(article.minutes),
      unit: progress.read[article.slug] ? "gelesen" : "Min.",
      href: articleHref(progress, article),
      tone: "green",
      minutes: article.minutes,
      done: !!progress.read[article.slug],
      short: true,
    },
    { title: "Ser und Estar", detail: "Grammatik · Stufe 1", value: todayLog.includes("grammar") ? "✓" : "3", unit: todayLog.includes("grammar") ? "geübt" : "Min.", href: "/grammatik/ser-estar", tone: "blue", minutes: 3, done: todayLog.includes("grammar"), short: false },
    { title: "Selbst sprechen", detail: "Dein Lieblingscafé", value: todayLog.includes("speak") ? "✓" : "3", unit: todayLog.includes("speak") ? "geübt" : "Min.", href: "/sprechen", tone: "clay", minutes: 3, done: todayLog.includes("speak"), short: true },
  ];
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

      <Link href={articleHref(progress, article)} className="relative mx-5 mt-5 block h-[210px] overflow-hidden rounded-[32px] bg-gradient-to-b from-[#e3ebe9] to-[#d3dde3]">
        <Hills className="absolute inset-0 h-full w-full" />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/85 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold backdrop-blur">
          <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-forest text-lime">
            <Icon name="play" size={13} />
          </span>
          {article.title} · {article.minutes} Min.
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
                {s.done ? (
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-leaf">
                    <Icon name="check" size={18} stroke={2.2} />
                  </span>
                ) : (
                  <Orb tone={s.tone} />
                )}
                <span className="min-w-0 flex-1">
                  <span className={cx("block text-[16px] font-semibold", s.done && "text-moss")}>{s.title}</span>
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
        {focus ? (
          <>
            <p className="font-serif text-[24px] leading-tight">{focus.label}</p>
            <p className="mt-1.5 text-[14px] text-moss">
              {focus.count}× in den letzten 30 Tagen – zuletzt: <em>{focus.example}</em>. Neue Texte üben das gezielt.
            </p>
          </>
        ) : (
          <>
            <p className="font-serif text-[24px] leading-tight">Ser und Estar</p>
            <p className="mt-1.5 text-[14px] text-moss">Dein aktuelles Grammatikthema. Sobald die KI deine Antworten korrigiert, zeigt dir dieser Platz, wo du am meisten übst.</p>
          </>
        )}
      </Sheet>

      <Sheet className="mt-3 rounded-[28px] py-4">
        <div className="mb-2.5 flex items-baseline justify-between">
          <p className="text-[12px] font-bold text-sage">Diese Woche</p>
          <span className="text-[12px] text-sage">{days.filter((d) => d.done).length === 1 ? "1 Lerntag" : `${days.filter((d) => d.done).length} Lerntage`}</span>
        </div>
        <div className="flex justify-between">
          {days.map((d, i) => (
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
