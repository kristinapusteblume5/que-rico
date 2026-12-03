"use client";

import Link from "next/link";
import { useState } from "react";
import { Hills } from "@/components/hills";
import { cx, Icon, Orb, Sheet, SheetTitle } from "@/components/ui";
import { todaysArticle } from "@/lib/learning";
import { articles } from "@/lib/sample-data";
import { useProgress } from "@/lib/store";
import { shortDate } from "@/lib/format";

const tones = ["green", "blue", "clay", "lime"] as const;
type Filter = "alle" | "neu" | "gelesen";

export function MagazineView() {
  const { progress } = useProgress();
  const [filter, setFilter] = useState<Filter>("alle");
  const today = todaysArticle(progress);
  const readCount = articles.filter((a) => progress.read[a.slug]).length;
  const rest = articles
    .filter((a) => a.slug !== today.slug)
    .filter((a) => filter === "alle" || (filter === "gelesen" ? progress.read[a.slug] : !progress.read[a.slug]));
  const todayRead = !!progress.read[today.slug];

  return (
    <div className="fade-in">
      <header className="px-5 pt-8 text-center">
        <p className="font-serif text-[20px] italic">Tu revista</p>
        <h1 className="text-[56px] leading-none">Lesen</h1>
        <p className="mt-2 text-[14px] text-moss">
          {readCount} von {articles.length} Texten gelesen
        </p>
      </header>

      <Link href={`/lesen/${today.slug}`} className="relative mx-5 mt-5 block overflow-hidden rounded-[32px] bg-gradient-to-b from-[#e3ebe9] to-[#d3dde3]">
        <Hills variant="b" className="absolute inset-0 h-full w-full opacity-90" />
        <div className="relative px-5 pb-5 pt-5">
          <span className="rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold">
            Heute · {today.kicker}
          </span>
          <p className="mt-16 max-w-[85%] font-serif text-[34px] leading-[1.02]">{today.title}</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/85 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold">
            <span className={cx("grid h-[30px] w-[30px] place-items-center rounded-full", todayRead ? "bg-lime text-forest" : "bg-forest text-lime")}>
              <Icon name={todayRead ? "check" : "play"} size={13} stroke={2.4} />
            </span>
            {todayRead ? "Heute gelesen" : `Lesen & hören · ${today.minutes} Min.`}
          </span>
        </div>
      </Link>

      <Sheet className="mt-5">
        <SheetTitle aside={`${articles.length - 1} Texte`}>Weitere Texte</SheetTitle>
        <div className="mt-2 flex gap-2">
          {(
            [
              ["alle", "Alle"],
              ["neu", "Ungelesen"],
              ["gelesen", "Gelesen"],
            ] as const
          ).map(([id, l]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={cx("min-h-9 rounded-full px-4 text-[13px] font-semibold", filter === id ? "bg-lime-grad" : "bg-mist text-sage")}
            >
              {l}
            </button>
          ))}
        </div>
        <ul className="mt-1">
          {rest.map((a, i) => {
            const read = progress.read[a.slug];
            return (
              <li key={a.slug} className={i < rest.length - 1 ? "border-b border-line" : ""}>
                <Link href={`/lesen/${a.slug}`} className="flex items-center gap-3.5 py-3.5">
                  {read ? (
                    <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-leaf text-forest">
                      <Icon name="check" size={18} stroke={2.2} />
                    </span>
                  ) : (
                    <Orb tone={tones[i % tones.length]} />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-sage">
                      {a.kicker} · {a.level}
                    </p>
                    <p className={cx("font-serif text-[21px] leading-tight", read && "text-moss")}>{a.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-[13px] text-sage">{a.intro}</p>
                  </div>
                  <span className="shrink-0 text-right">
                    {read ? (
                      <span className="block rounded-full bg-leaf px-2.5 py-1 text-[12px] font-semibold">gelesen · {shortDate(read)}</span>
                    ) : (
                      <>
                        <span className="block font-serif text-[22px] leading-tight">{a.minutes}</span>
                        <span className="block text-[12px] text-sage">Min.</span>
                      </>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
          {rest.length === 0 && <li className="py-6 text-center text-[14px] text-sage">{filter === "gelesen" ? "Noch nichts gelesen." : "Alles gelesen – ¡muy bien!"}</li>}
        </ul>
        <p className="mt-2 rounded-2xl bg-mist px-4 py-3 text-[13px] text-moss">Mit der KI-Integration kommen hier jeden Tag neue Texte zu deinen Themen dazu.</p>
      </Sheet>
    </div>
  );
}
