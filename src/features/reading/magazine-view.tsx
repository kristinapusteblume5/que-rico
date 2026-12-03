"use client";

import Link from "next/link";
import { useState } from "react";
import { Hills } from "@/components/hills";
import { Button, cx, Icon, Orb, Sheet, SheetTitle } from "@/components/ui";
import { allArticles, articleHref, dueToday, todaysArticle, todaysNewWords } from "@/lib/learning";
import { generateText } from "@/lib/ai/client";
import type { AiError } from "@/lib/ai/types";
import { AiNotice } from "@/components/ai-notice";
import { mistakeStats } from "@/lib/progress";
import { useRouter } from "next/navigation";
import { useProgress } from "@/lib/store";
import { shortDate } from "@/lib/format";

const tones = ["green", "blue", "clay", "lime"] as const;
const TOPICS = ["Cafés & Alltagsmomente", "Natur & Spaziergänge", "Freundschaft", "Reisen", "Essen & Kochen", "Gefühle", "Kreativität", "Achtsamkeit", "Kultur"];
const KINDS = ["Kurze Geschichte", "Alltagsszene", "Dialog", "Magazinartikel", "Persönliche Erzählung"];
type Filter = "alle" | "neu" | "gelesen";

export function MagazineView() {
  const { progress, update } = useProgress();
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("alle");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [kind, setKind] = useState(KINDS[0]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AiError | null>(null);
  const articles = allArticles(progress);
  const isAi = (slug: string) => progress.generated.some((g) => g.slug === slug);

  const create = async () => {
    setBusy(true);
    setError(null);
    const focus = mistakeStats(progress)
      .filter((m) => m.label !== m.category)
      .slice(0, 2)
      .map((m) => m.label);
    const words = [...todaysNewWords(progress), ...dueToday(progress)].slice(0, 6).map((v) => v.es.split(" / ")[0]);
    const r = await generateText({ topic, kind, focus, words, share: progress.settings.share });
    setBusy(false);
    if (!r.ok) return setError(r.error);
    update((p) => ({ ...p, generated: [...p.generated, r.data].slice(-40) }));
    router.push(`/lesen/eigen?id=${encodeURIComponent(r.data.slug)}`);
  };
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

      <Link href={articleHref(progress, today)} className="relative mx-5 mt-5 block overflow-hidden rounded-[32px] bg-gradient-to-b from-[#e3ebe9] to-[#d3dde3]">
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
                <Link href={articleHref(progress, a)} className="flex items-center gap-3.5 py-3.5">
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
                      {isAi(a.slug) && <span className="ml-1.5 rounded-full bg-lime px-1.5 py-px text-[11px] text-forest">für dich</span>}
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
      </Sheet>

      <Sheet className="mt-3">
        <SheetTitle>Neuer Text für dich</SheetTitle>
        <p className="mt-1 text-[13px] text-sage">
          Die KI schreibt einen Text auf deinem Niveau – mit deinen neuen und fälligen Wörtern und den Grammatikthemen, bei denen du oft Fehler machst.
        </p>
        <p className="mt-3 text-[13px] font-semibold">Thema</p>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={cx("min-h-9 rounded-full px-3.5 text-[13px] font-semibold", topic === t ? "bg-forest text-lime" : "bg-mist text-sage")}>
              {t}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[13px] font-semibold">Textart</p>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={cx("min-h-9 rounded-full px-3.5 text-[13px] font-semibold", kind === k ? "bg-forest text-lime" : "bg-mist text-sage")}>
              {k}
            </button>
          ))}
        </div>
        <Button onClick={create} disabled={busy} className="mt-4 w-full">
          {busy ? "Wird geschrieben … (ca. 20 Sek.)" : "Text schreiben lassen →"}
        </Button>
        {error && (
          <div className="mt-3">
            <AiNotice error={error} />
          </div>
        )}
      </Sheet>
    </div>
  );
}
