"use client";

// Vokabeln als Karteikarten: antippen = umdrehen, nach rechts wischen = gewusst,
// nach links wischen = nochmal (die Karte wandert ans Ende des Stapels).

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, ButtonLink, cx, Highlight, Icon, RoundLink } from "@/components/ui";
import { buildQueue, type QueueMode } from "@/lib/learning";
import { recordReview } from "@/lib/progress";
import type { ReviewCard } from "@/lib/sample-data";
import { speak } from "@/lib/speak";
import { useProgress } from "@/lib/store";

const bare = (s: string) => s.replace(/^(el|la|los|las) /, "").split(" / ")[0];

export function ReviewSession() {
  const params = useSearchParams();
  const mode = (["neu", "faellig", "alle"].includes(params.get("modus") ?? "") ? params.get("modus") : "alle") as QueueMode;
  const limit = Number(params.get("n")) || undefined;
  const { progress, ready } = useProgress();
  if (!ready) return <div className="min-h-dvh" />;
  // Der Stapel wird einmal beim Start festgelegt
  return <Deck initial={buildQueue(progress, new Date(), mode, limit)} mode={mode} />;
}

function Deck({ initial, mode }: { initial: ReviewCard[]; mode: QueueMode }) {
  const { update } = useProgress();
  const [queue, setQueue] = useState(initial);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0);
  const [dragging, setDragging] = useState(false);
  const [known, setKnown] = useState(0);
  const [again, setAgain] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const card = queue[idx];

  const decide = useCallback(
    (dir: 1 | -1) => {
      if (!card || leaving) return;
      setLeaving(dir);
      setTimeout(() => {
        update((p) => recordReview(p, card.vocab, dir === 1 ? "richtig" : "falsch").progress);
        if (dir === 1) setKnown((k) => k + 1);
        else {
          setAgain((a) => a + 1);
          setQueue((q) => [...q, card]); // nach hinten in den Stapel
        }
        setIdx((i) => i + 1);
        setFlipped(false);
        setDx(0);
        setLeaving(0);
      }, 220);
    },
    [card, leaving, update],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") decide(1);
      if (e.key === "ArrowLeft") decide(-1);
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [decide]);

  const remaining = queue.length - idx;

  if (!card) {
    const total = known + again;
    return (
      <div className="fade-in px-5 pt-5 text-center">
        <div className="flex h-11 items-center">
          <RoundLink href="/vokabeln" label="Zu den Vokabeln" icon="close" />
        </div>
        <p className="mt-14 font-serif text-[22px] italic">{total ? "¡Muy bien!" : "Todo listo"}</p>
        <h1 className="text-[52px] leading-none">{total ? "Geschafft" : mode === "neu" ? "Keine neuen Wörter" : "Nichts fällig"}</h1>
        <p className="mx-auto mt-3 max-w-[300px] text-moss">
          {total
            ? "Was du gewusst hast, kommt in ein paar Tagen wieder. Was du nochmal sehen wolltest, kommt bald wieder dran."
            : mode === "neu"
              ? "Für heute hast du alle neuen Wörter gesehen. Starte ein Vokabelpaket für mehr."
              : "Heute ist nichts fällig. Lies einen Text oder lern neue Wörter."}
        </p>
        {total > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-2.5 text-left">
            <div className="rounded-[20px] bg-paper px-4 py-3">
              <p className="text-[11px] font-bold text-sage">Gewusst</p>
              <p className="font-serif text-[32px] leading-tight">{known}</p>
            </div>
            <div className="rounded-[20px] bg-paper px-4 py-3">
              <p className="text-[11px] font-bold text-sage">Nochmal geübt</p>
              <p className="font-serif text-[32px] leading-tight">{again}</p>
            </div>
          </div>
        )}
        <ButtonLink href="/vokabeln" variant="quiet" className="mt-8 w-full">
          Zu meinen Vokabeln
        </ButtonLink>
      </div>
    );
  }

  const v = card.vocab;
  const tilt = leaving ? leaving * 480 : dx;

  const onDown = (e: React.PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!start.current) return;
    const mx = e.clientX - start.current.x;
    if (Math.abs(mx) > Math.abs(e.clientY - start.current.y)) setDx(mx);
  };
  const onUp = () => {
    if (!start.current) return;
    start.current = null;
    setDragging(false);
    if (dx > 90) decide(1);
    else if (dx < -90) decide(-1);
    else {
      if (Math.abs(dx) < 8) setFlipped((f) => !f);
      setDx(0);
    }
  };

  // Vorder- und Rückseite je nach Übungsart
  const sentence = card.kind === "gap" || card.kind === "verb" ? card.sentence : null;
  // Auf der Rückseite: der Satz der Übung (Lücke ausgefüllt) samt Übersetzung, sonst der Beispielsatz
  const backSentence =
    card.kind === "gap" || card.kind === "verb"
      ? { es: card.sentence.replace("___", card.answers[0]), de: card.sentenceDe }
      : card.kind === "es-de" && card.context
        ? { es: card.context, de: card.contextDe }
        : v.exampleEs
          ? { es: v.exampleEs, de: v.exampleDe }
          : null;
  const front =
    card.kind === "de-es" ? (
      <>
        <p className="text-[13px] font-semibold text-sage">Wie heißt das auf Spanisch?</p>
        <p className="mt-6 font-serif text-[40px] leading-[1.05]">{v.de}</p>
      </>
    ) : sentence ? (
      <>
        <p className="text-[13px] font-semibold text-sage">
          {card.kind === "gap" ? "Was fehlt?" : "Welche Verbform?"} · <Highlight>{card.kind === "gap" ? card.hint : card.kind === "verb" ? card.prompt : ""}</Highlight>
        </p>
        <p className="mt-6 font-serif text-[30px] leading-[1.15]">
          {sentence.split("___")[0]}
          <span className="inline-block min-w-[90px] border-b-2 border-forest">&nbsp;</span>
          {sentence.split("___")[1]}
        </p>
      </>
    ) : (
      <>
        <p className="text-[13px] font-semibold text-sage">{v.stage === 0 && mode !== "faellig" ? "Neues Wort" : "Was heißt das?"}</p>
        <p className="mt-6 font-serif text-[48px] leading-none">{v.es}</p>
        {card.kind === "es-de" && card.context && <p className="mt-4 font-serif text-[20px] leading-snug text-moss">{card.context}</p>}
      </>
    );

  return (
    <div className="-mb-28 flex min-h-dvh flex-col px-5 pb-6 pt-5">
      <div className="flex h-11 items-center gap-3">
        <RoundLink href="/vokabeln" label="Beenden" icon="close" />
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper">
          <div className="h-1.5 rounded-full bg-gradient-to-r from-[#b9dc86] to-lime-strong transition-[width] duration-300" style={{ width: `${(known / (known + remaining)) * 100}%` }} />
        </div>
        <span className="whitespace-nowrap text-[13px] font-semibold text-moss">noch {remaining}</span>
      </div>

      {/* Karte */}
      <div className="relative mt-5 h-[min(52dvh,440px)] min-h-[320px] [perspective:1200px]">
        <div
          role="button"
          tabIndex={0}
          aria-label={flipped ? "Karte umdrehen: Vorderseite" : "Karte umdrehen: Lösung"}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
          className="absolute inset-0 cursor-grab touch-pan-y select-none"
          style={{
            transform: `translateX(${tilt}px) rotate(${tilt / 22}deg)`,
            transition: dragging ? "none" : "transform 220ms ease-out",
          }}
        >
          <div
            className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none"
            style={{ transform: flipped ? "rotateY(180deg)" : "none" }}
          >
            {/* Vorderseite */}
            <div className="absolute inset-0 flex flex-col rounded-[34px] bg-paper p-6 text-center shadow-[0_12px_40px_#1e3a2614] [backface-visibility:hidden]">
              <SwipeTint dx={dx} leaving={leaving} />
              <div className="relative flex flex-1 flex-col justify-center">{front}</div>
              <p className="relative text-[12px] text-sage">Antippen zum Umdrehen</p>
            </div>
            {/* Rückseite */}
            <div className="absolute inset-0 flex flex-col rounded-[34px] bg-forest p-6 text-center text-paper shadow-[0_12px_40px_#1e3a2626] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <SwipeTint dx={dx} leaving={leaving} />
              <div className="relative flex flex-1 flex-col justify-center">
                <p className="font-serif text-[42px] leading-none text-lime">{v.es}</p>
                <p className="mt-2 text-[18px] font-semibold">{v.de}</p>
                {v.regionNote && <p className="mt-1 text-[12px] text-[#c9d6cd]">{v.regionNote}</p>}
                {backSentence && (
                  <div className="mt-5 rounded-[22px] bg-white/10 px-4 py-3 text-left">
                    <p className="font-serif text-[19px] leading-snug">{backSentence.es}</p>
                    {backSentence.de && <p className="text-[13px] text-[#c9d6cd]">{backSentence.de}</p>}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Anhören: Wort und Satz getrennt */}
      <div className="mt-4 flex justify-center gap-2">
        <button
          type="button"
          onClick={() => speak(bare(v.es), { speed: 0.9 })}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper px-4 text-[14px] font-semibold"
        >
          <Icon name="sound" size={17} /> Wort
        </button>
        {backSentence && (
          <button type="button" onClick={() => speak(backSentence?.es ?? v.exampleEs)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper px-4 text-[14px] font-semibold">
            <Icon name="sound" size={17} /> Satz
          </button>
        )}
      </div>

      {/* Knöpfe als Alternative zum Wischen */}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Button variant="quiet" onClick={() => decide(-1)} className="min-h-14 bg-clay text-clay-ink hover:bg-clay">
          ✕ Nochmal
        </Button>
        <Button onClick={() => decide(1)} className="min-h-14">
          ✓ Gewusst
        </Button>
      </div>
    </div>
  );
}

/** Beim Wischen färbt sich die Karte leicht: grün = gewusst, rötlich = nochmal. */
function SwipeTint({ dx, leaving }: { dx: number; leaving: 0 | 1 | -1 }) {
  const d = leaving ? leaving * 120 : dx;
  const o = Math.min(Math.abs(d) / 120, 1) * 0.55;
  if (!o) return null;
  return <div className={cx("pointer-events-none absolute inset-0 rounded-[34px]", d > 0 ? "bg-lime" : "bg-clay")} style={{ opacity: o }} />;
}
