"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Button, ButtonLink, cx, Highlight, Icon, RoundLink } from "@/components/ui";
import { buildQueue } from "@/lib/learning";
import { recordReview, stateOf } from "@/lib/progress";
import type { ReviewCard } from "@/lib/sample-data";
import { useProgress } from "@/lib/store";
import { speak } from "@/lib/speak";
import { nextLabel } from "@/lib/srs";
import type { SrsResult } from "@/lib/types";

const kindLabel: Record<ReviewCard["kind"], string> = {
  "es-de": "Verstehen",
  "de-es": "Selbst eingeben",
  gap: "Lücke ergänzen",
  verb: "Verbform",
  own: "Eigener Satz",
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[¿¡.,!?;:"«»]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const noAccents = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");

type Check = "richtig" | "akzent" | "falsch";
function check(input: string, answers: string[]): Check {
  const a = norm(input);
  if (answers.some((x) => norm(x) === a)) return "richtig";
  if (answers.some((x) => noAccents(norm(x)) === noAccents(a))) return "akzent";
  return "falsch";
}

export function ReviewSession() {
  const { progress, ready } = useProgress();
  if (!ready) return <div className="min-h-dvh" />;
  // Die Reihenfolge wird einmal beim Start festgelegt
  return <Session initial={buildQueue(progress)} />;
}

function Session({ initial }: { initial: ReviewCard[] }) {
  const { progress, update } = useProgress();
  const [queue, setQueue] = useState<ReviewCard[]>(initial);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<Check | null>(null);
  const [tally, setTally] = useState<Record<SrsResult, number>>({ falsch: 0, unsicher: 0, richtig: 0 });
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  const card = queue[idx];
  const total = queue.length;

  const rate = (r: SrsResult) => {
    let out!: ReturnType<typeof recordReview>["outcome"];
    update((p) => {
      const res = recordReview(p, card.vocab, r);
      out = res.outcome;
      return res.progress;
    });
    setTally((t) => ({ ...t, [r]: t[r] + 1 }));
    if (out.requeue) {
      const again = { ...card };
      setQueue((q) => {
        const copy = [...q];
        const at = out.requeue === "soon" ? Math.min(idx + 3, copy.length) : copy.length;
        copy.splice(at, 0, again);
        return copy;
      });
    }
    setRevealed(false);
    setInput("");
    setResult(null);
    setIdx((i) => i + 1);
  };

  const submit = () => {
    if (!card || card.kind === "es-de" || card.kind === "own") return setRevealed(true);
    setResult(check(input, card.answers));
    setRevealed(true);
  };

  const add = (ch: string) => {
    setInput((v) => v + ch);
    inputRef.current?.focus();
  };

  if (!card) {
    return (
      <div className="fade-in px-5 pt-5 text-center">
        <div className="flex h-11 items-center">
          <RoundLink href="/" label="Zurück zu Heute" icon="close" />
        </div>
        <p className="mt-16 font-serif text-[22px] italic">¡Muy bien!</p>
        <h1 className="text-[56px] leading-none">{total ? "Geschafft" : "Alles erledigt"}</h1>
        <p className="mx-auto mt-3 max-w-[300px] text-moss">
          {total ? "Die nächsten Termine sind eingeplant. Was du falsch hattest, kommt in den nächsten Tagen wieder." : "Heute ist nichts fällig. Lies einen Text oder starte ein Vokabelpaket."}
        </p>
        <div className="mt-8 grid grid-cols-3 gap-2.5 text-left">
          {(["richtig", "unsicher", "falsch"] as SrsResult[]).map((r) => (
            <div key={r} className="rounded-[20px] bg-paper px-3.5 py-3">
              <p className="text-[11px] font-bold capitalize text-sage">{r === "richtig" ? "Sicher" : r}</p>
              <p className="font-serif text-[30px] leading-tight">{tally[r]}</p>
            </div>
          ))}
        </div>
        <ButtonLink href="/" className="mt-8 w-full">
          Zurück zu Heute
        </ButtonLink>
      </div>
    );
  }

  const v = card.vocab;
  const needsInput = card.kind === "de-es" || card.kind === "gap" || card.kind === "verb";
  const gapAnswer = card.kind === "gap" || card.kind === "verb" ? card.answers[0] : "";

  return (
    <div className="-mb-28 flex min-h-dvh flex-col">
      <div className="px-5 pt-5">
        <div className="flex h-11 items-center gap-3">
          <RoundLink href="/" label="Wiederholung beenden" icon="close" />
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper">
            <div className="h-1.5 rounded-full bg-gradient-to-r from-[#b9dc86] to-lime-strong transition-[width] duration-300" style={{ width: `${(idx / total) * 100}%` }} />
          </div>
          <span className="whitespace-nowrap font-serif text-[22px]">
            {idx + 1} <span className="text-[16px] text-sage">/ {total}</span>
          </span>
        </div>

        <div key={idx} className="fade-in pb-6 pt-7 text-center">
          <p className="text-[14px] text-moss">
            {kindLabel[card.kind]}
            {card.kind === "gap" && (
              <>
                {" "}
                · <Highlight>{card.hint}</Highlight>
              </>
            )}
            {card.kind === "verb" && (
              <>
                {" "}
                · <Highlight>{card.prompt}</Highlight>
              </>
            )}
          </p>

          {card.kind === "es-de" && (
            <>
              <p className="mt-3 font-serif text-[52px] leading-none">{v.es}</p>
              <p className="mx-auto mt-3 max-w-[320px] font-serif text-[21px] leading-snug text-moss">{card.context ?? v.exampleEs}</p>
              <button type="button" onClick={() => speak(card.context ?? v.exampleEs)} className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-paper px-4 text-[13px] font-semibold">
                <Icon name="sound" size={16} /> Anhören
              </button>
            </>
          )}
          {card.kind === "de-es" && (
            <>
              <p className="mt-3 font-serif text-[40px] leading-[1.05]">{v.de}</p>
              <p className="mt-2 text-[13px] text-sage">{v.pos}{v.gender ? ` · ${v.gender === "f" ? "feminin" : "maskulin"}` : ""}</p>
            </>
          )}
          {(card.kind === "gap" || card.kind === "verb") && (
            <p className="mt-3 font-serif text-[34px] leading-[1.12]">
              {card.sentence.split("___")[0]}
              <span className={cx("inline-block min-w-[110px] border-b-2 border-forest italic", result === "richtig" ? "text-moss" : result ? "text-clay-ink" : "")}>{revealed ? gapAnswer : " "}</span>
              {card.sentence.split("___")[1]}
            </p>
          )}
          {card.kind === "own" && (
            <>
              <p className="mt-3 font-serif text-[52px] leading-none">{v.es}</p>
              <p className="mt-2 text-[15px] text-moss">{v.de}</p>
            </>
          )}
        </div>
      </div>

      <section className="shadow-soft pb-safe mt-auto rounded-t-[34px] bg-paper px-5 pt-5">
        {!revealed && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            {needsInput && (
              <>
                <label htmlFor="answer" className="mb-2 block font-serif text-[24px] italic">
                  Deine Antwort
                </label>
                <input
                  id="answer"
                  ref={inputRef as React.RefObject<HTMLInputElement>}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  lang="es"
                  className="h-14 w-full rounded-[20px] bg-mist px-4 text-[18px] font-semibold outline-none focus:ring-2 focus:ring-forest"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {["ñ", "á", "é", "í", "ó", "ú"].map((c) => (
                    <button key={c} type="button" onClick={() => add(c)} className="h-11 min-w-11 rounded-full bg-mist px-3 text-[16px] font-semibold">
                      {c}
                    </button>
                  ))}
                </div>
              </>
            )}
            {card.kind === "own" && (
              <>
                <label htmlFor="own" className="mb-2 block font-serif text-[24px] italic">
                  Dein eigener Satz
                </label>
                <textarea
                  id="own"
                  ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={2}
                  lang="es"
                  placeholder="Disfruto de …"
                  className="w-full resize-none rounded-[20px] bg-mist px-4 py-3 font-serif text-[20px] outline-none focus:ring-2 focus:ring-forest"
                />
              </>
            )}
            <Button type="submit" className="mt-4 w-full">
              {card.kind === "es-de" ? "Bedeutung zeigen" : card.kind === "own" ? "Fertig" : "Prüfen →"}
            </Button>
          </form>
        )}

        {revealed && (
          <div className="fade-in">
            <div className={cx("rounded-[22px] px-4 py-3.5", result === "falsch" ? "bg-clay" : "bg-lime")}>
              {card.kind === "es-de" && (
                <p className="font-semibold">
                  {v.es} = {v.de}
                </p>
              )}
              {needsInput && (
                <p className="font-semibold">
                  {result === "richtig" && "Richtig."}
                  {result === "akzent" && `Fast – achte auf den Akzent: ${card.answers[0]}`}
                  {result === "falsch" && `Richtig wäre: ${card.answers[0]}`}
                </p>
              )}
              {card.kind === "own" && <p className="font-semibold">{input ? `„${input}“` : "Kein Satz geschrieben."}</p>}
              {card.kind === "own" ? (
                <p className="mt-0.5 text-[14px]">Tipp: Für Feedback zu eigenen Sätzen nutze „Sprechen &amp; Schreiben“.</p>
              ) : (
                <>
                  <p className="mt-1 font-serif text-[18px] leading-snug">{card.kind === "es-de" && card.context ? card.context : v.exampleEs}</p>
                  <p className="text-[13px] text-moss">{card.kind === "es-de" && card.context ? card.contextDe : v.exampleDe}</p>
                </>
              )}
            </div>
            <p className="mb-2.5 mt-4 font-serif text-[22px] italic">Wie sicher warst du?</p>
            <div className="grid grid-cols-3 gap-2.5">
              {(["falsch", "unsicher", "richtig"] as SrsResult[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => rate(r)}
                  className={cx("flex min-h-[72px] flex-col items-center justify-center rounded-[22px]", r === "richtig" ? "bg-lime-grad" : "bg-mist")}
                >
                  <span className="font-bold">{r === "richtig" ? "Sicher" : r === "falsch" ? "Falsch" : "Unsicher"}</span>
                  <span className="text-[12px] text-sage">{nextLabel(stateOf(progress, v).stage, r, progress.settings.intervals)}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <p className="py-4 text-center text-[12px] text-sage">
          <Link href="/vokabeln" className="underline-offset-2 hover:underline">
            Zur Sammlung
          </Link>
        </p>
      </section>
    </div>
  );
}
