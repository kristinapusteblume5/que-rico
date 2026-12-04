"use client";

import Link from "next/link";
import { useState } from "react";
import { Hills } from "@/components/hills";
import { Button, cx, Icon, Orb, RoundLink, Sheet, SheetTitle } from "@/components/ui";
import { articleHref, currentGrammarTopic, dailySteps, todaysArticle, type LessonMode } from "@/lib/learning";
import { useFlow } from "@/lib/flow";
import { useRouter } from "next/navigation";
import { mistakeStats, week } from "@/lib/progress";
import { user } from "@/lib/sample-data";
import { useProgress } from "@/lib/store";

export function TodayView() {
  const flowCtl = useFlow();
  const router = useRouter();
  const [modeChoice, setMode] = useState<LessonMode>("full");
  const mode: LessonMode = flowCtl.flow?.mode ?? modeChoice;
  const { progress, ready } = useProgress();
  const article = todaysArticle(progress);
  const grammar = currentGrammarTopic(progress);
  // Das Datum erst nach dem Laden auf dem Gerät auswerten (sonst passt die vorgerenderte Seite nicht)
  const focus = mistakeStats(progress)[0];
  const days = week(progress).map((d) => (ready ? d : { ...d, today: false, done: false }));
  const steps = dailySteps(progress, mode);
  const tones = { neu: "green", wiederholen: "lime", lesen: "green", grammatik: "blue", sprechen: "clay" } as const;
  const nextStep = steps.find((st) => !st.done);
  const allDone = !nextStep;
  const begin = () => {
    flowCtl.start(mode);
    if (nextStep) router.push(nextStep.href);
  };
  const visible = steps;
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
              disabled={!!flowCtl.flow}
              className={cx("min-h-10 rounded-full text-[14px] font-semibold transition-colors", mode === id ? "bg-white text-forest shadow-[0_2px_8px_#1e3a2614]" : "text-sage")}
            >
              {label}
            </button>
          ))}
        </div>
        <ul>
          {visible.map((s, i) => (
            <li key={s.id}>
              <Link href={s.href} onClick={() => flowCtl.start(mode)} className={cx("flex items-center gap-3.5 py-3", i < visible.length - 1 && "border-b border-line")}>
                {s.done ? (
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-leaf">
                    <Icon name="check" size={18} stroke={2.2} />
                  </span>
                ) : (
                  <Orb tone={tones[s.id]} />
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
        {allDone ? (
          <p className="mt-3 rounded-full bg-leaf py-3 text-center text-[15px] font-semibold">¡Hecho! Für heute geschafft ✓</p>
        ) : (
          <Button onClick={begin} className="mt-3 w-full">
            {flowCtl.flow ? `Weiter mit: ${nextStep!.title} →` : "Lektion starten →"}
          </Button>
        )}
        {flowCtl.flow && !allDone && (
          <button type="button" onClick={flowCtl.stop} className="mt-2 min-h-10 w-full text-[13px] font-semibold text-sage">
            Länge ändern
          </button>
        )}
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
            <p className="font-serif text-[24px] leading-tight">{grammar.title}</p>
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
