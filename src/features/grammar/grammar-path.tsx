"use client";

import Link from "next/link";
import { Icon, Orb, Sheet, SheetTitle, StageBar } from "@/components/ui";
import { cx } from "@/lib/cx";
import { currentGrammarTopic } from "@/lib/learning";
import { lessonById } from "@/lib/grammar-lessons";
import { grammarLevel } from "@/lib/progress";
import { grammarTopics } from "@/lib/sample-data";
import { useProgress } from "@/lib/store";
import type { Phase } from "@/lib/types";

const phases: { id: Phase; title: string; note: string }[] = [
  { id: 1, title: "Grundlagen", note: "Das Fundament für freies Sprechen." },
  { id: 2, title: "Ausbau", note: "Öffnet sich, wenn die Grundlagen sitzen." },
  { id: 3, title: "Vertiefung", note: "Feinheiten für später." },
];

export function GrammarPath() {
  const { progress } = useProgress();
  const p1 = grammarTopics.filter((t) => t.phase === 1);
  const level = (id: string) => grammarLevel(progress, id);
  const current = currentGrammarTopic(progress);
  const started = p1.filter((t) => level(t.id) > 0).length;
  return (
    <div className="fade-in">
      <header className="px-5 pt-8 text-center">
        <p className="font-serif text-[20px] italic">Tu camino</p>
        <h1 className="text-[56px] leading-none">Grammatik</h1>
        <p className="mx-auto mt-3 max-w-[320px] text-[14px] text-moss">
          Jedes Thema hat drei Stufen: verstehen, festigen, verfeinern. Du musst nicht alles perfekt können, um weiterzugehen.
        </p>
      </header>

      {phases.map((ph) => {
        const topics = grammarTopics.filter((t) => t.phase === ph.id);
        const locked = ph.id > 1;
        return (
          <Sheet key={ph.id} className="mt-5">
            <SheetTitle aside={ph.id === 1 ? `${started} von ${p1.length} geschafft` : "später"}>
              Phase {ph.id} · {ph.title}
            </SheetTitle>
            <p className="mb-1 text-[13px] text-sage">{ph.note}</p>
            <ul className={cx(locked && "opacity-60")}>
              {topics.map((t, i) => {
                const inner = (
                  <>
                    <Orb tone={t.id === current.id ? "lime" : level(t.id) >= 2 ? "green" : level(t.id) === 1 ? "blue" : "clay"} size={34} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[16px] font-semibold">{t.title}</span>
                      <span className="block truncate text-[12px] text-sage">{t.short}</span>
                    </span>
                    {t.id === current.id && level(t.id) === 0 ? (
                      <span className="bg-lime-grad inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-bold">
                        Jetzt <Icon name="chevron" size={14} />
                      </span>
                    ) : (
                      !locked && <StageBar level={level(t.id)} />
                    )}
                  </>
                );
                const cls = cx("flex items-center gap-3.5 py-3", i < topics.length - 1 && "border-b border-line");
                return (
                  <li key={t.id}>
                    {lessonById(t.id) ? (
                      <Link href={`/grammatik/${t.id}`} className={cls}>
                        {inner}
                      </Link>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Sheet>
        );
      })}
      <p className="mx-5 mt-4 text-center text-[12px] text-sage">Phase 2 und 3 folgen als Update, sobald die Grundlagen sitzen.</p>
    </div>
  );
}
