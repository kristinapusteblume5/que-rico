"use client";

import { useState } from "react";
import { Hills } from "@/components/hills";
import { Button, ButtonLink, cx, Highlight, Icon, Orb } from "@/components/ui";
import { naturalVersion, practicePrompts, sampleAnswer, sampleFeedback } from "@/lib/sample-data";
import { logActivity } from "@/lib/progress";
import { speak } from "@/lib/speak";
import { useProgress } from "@/lib/store";
import { mmss, useRecorder } from "./use-recorder";

export function PracticeView() {
  const [pi, setPi] = useState(0);
  const [mode, setMode] = useState<"speak" | "write">("speak");
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState(false);
  const rec = useRecorder();
  const { update } = useProgress();
  const showFeedback = () => {
    setFeedback(true);
    update((p) => logActivity(p, "speak"));
  };
  const prompt = practicePrompts[pi];

  const choose = (i: number) => {
    setPi(i);
    setFeedback(false);
    setText("");
    rec.reset();
  };

  const corrections = sampleFeedback.filter((f) => f.category !== "Korrekt" && f.category !== "Alternative");
  const hints = sampleFeedback.filter((f) => f.category === "Alternative");
  const correct = sampleFeedback.filter((f) => f.category === "Korrekt");

  return (
    <div className="fade-in">
      <div className="px-5 pt-5 text-center">
        <div role="tablist" aria-label="Antwortart" className="mx-auto flex w-max rounded-full bg-paper p-1">
          {(
            [
              ["speak", "Sprechen"],
              ["write", "Schreiben"],
            ] as const
          ).map(([id, l]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={cx("min-h-[38px] rounded-full px-4 text-[14px] font-semibold", mode === id && "bg-lime-grad")}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1">
          {practicePrompts.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={pi === i}
              onClick={() => choose(i)}
              className={cx("min-h-9 shrink-0 rounded-full px-3.5 text-[13px] font-semibold", pi === i ? "bg-forest text-lime" : "bg-paper text-sage")}
            >
              {p.kind}
            </button>
          ))}
        </div>

        <h1 className="mt-5 text-[38px] leading-[1.05]">{prompt.prompt}</h1>
        <p className="mt-2 text-[14px] text-moss">{prompt.hintDe}</p>
      </div>

      {mode === "speak" ? (
        <>
          <div className="relative mx-5 mt-4 h-[170px] overflow-hidden rounded-[32px] bg-gradient-to-b from-[#e3ebe9] to-[#d3dde3]">
            <Hills variant="b" className={cx("absolute inset-0 h-full w-full transition-transform duration-700", rec.state === "recording" && "scale-[1.04]")} />
            <span className="absolute left-1/2 top-3.5 -translate-x-1/2 rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold">
              {rec.state === "recording" ? `Aufnahme · ${mmss(rec.seconds)}` : rec.state === "done" ? `Deine Aufnahme · ${mmss(rec.seconds)}` : "Bereit"}
            </span>
          </div>
          <div className="relative -mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => (rec.state === "recording" ? rec.stop() : rec.start())}
              aria-label={rec.state === "recording" ? "Aufnahme beenden" : "Aufnahme starten"}
              className={cx(
                "inline-flex min-h-14 items-center gap-2.5 rounded-full py-2 pl-2 pr-6 text-[15px] font-bold shadow-[0_10px_24px_#1e3a2626]",
                rec.state === "recording" ? "bg-forest text-lime" : "bg-lime-grad",
              )}
            >
              <span className={cx("grid h-[38px] w-[38px] place-items-center rounded-full", rec.state === "recording" ? "pulse bg-lime text-forest" : "bg-forest text-lime")}>
                <Icon name={rec.state === "recording" ? "stop" : "mic"} size={18} stroke={2} />
              </span>
              {rec.state === "recording" ? "Fertig" : rec.state === "done" ? "Neu aufnehmen" : "Tippen und losreden"}
            </button>
          </div>
          <div className="mx-5 mt-4 text-center text-[13px] text-sage">
            {rec.state === "denied" && <p className="text-clay-ink">Kein Mikrofon-Zugriff. Erlaube ihn in den Browser-Einstellungen.</p>}
            {rec.state === "unsupported" && <p className="text-clay-ink">Dieser Browser kann keine Aufnahmen machen.</p>}
            {rec.state === "done" && rec.url && (
              <div className="space-y-3">
                <audio controls src={rec.url} className="w-full" />
                <p>Die Transkription deiner Aufnahme kommt in Schritt 5. Bis dahin zeigt das Feedback ein Beispiel.</p>
                <Button onClick={showFeedback} className="w-full">
                  Feedback ansehen →
                </Button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="mx-5 mt-4">
          <label htmlFor="txt" className="sr-only">
            Deine Antwort
          </label>
          <textarea
            id="txt"
            rows={4}
            lang="es"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escribe aquí …"
            className="w-full resize-none rounded-[26px] bg-paper px-4 py-4 font-serif text-[21px] leading-snug outline-none focus:ring-2 focus:ring-forest"
          />
          <div className="mt-3 flex gap-2.5">
            <Button variant="quiet" onClick={() => setText(sampleAnswer)} className="px-4">
              Beispiel
            </Button>
            <Button onClick={showFeedback} disabled={!text.trim()} className="flex-1">
              Feedback holen →
            </Button>
          </div>
        </div>
      )}

      {feedback && (
        <section className="fade-in mx-3 mt-5 rounded-[34px] bg-paper px-5 py-5">
          <p className="mb-2 rounded-2xl bg-mist px-3.5 py-2.5 text-[12px] text-moss">
            Beispiel-Feedback: So wird die KI-Korrektur aussehen. Echte Korrekturen deiner Antworten kommen in Schritt 4.
          </p>
          <p className="text-[12px] font-bold text-sage">Deine Antwort</p>
          <p className="mb-4 font-serif text-[21px] leading-snug">{sampleAnswer}</p>

          <div className="flex items-baseline justify-between">
            <h2 className="text-[28px] italic">Feedback</h2>
            <span className="text-[13px] text-sage">
              {corrections.length} Korrekturen · {hints.length} Hinweis
            </span>
          </div>
          <p className="text-[14px] text-moss">Gut verständlich und lebendig erzählt.</p>

          <ul className="mt-1">
            {[...corrections, ...hints].map((f, i, arr) => (
              <li key={i} className={cx("flex gap-3.5 py-3.5", i < arr.length - 1 && "border-b border-line")}>
                <Orb tone={f.category === "Alternative" ? "blue" : "clay"} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-bold text-sage">
                    {f.category === "Alternative" ? "Hinweis · kein Fehler" : f.category}
                    {f.topic ? ` · ${f.topic}` : ""}
                  </p>
                  <p className="mt-0.5 text-[16px]">
                    <span className={f.category === "Alternative" ? "" : "text-clay-ink line-through"}>{diffPart(f.original, f.corrected).from}</span> →{" "}
                    <strong className="font-semibold">{diffPart(f.original, f.corrected).to}</strong>
                  </p>
                  <p className="mt-0.5 text-[13px] text-sage">{f.explanation}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-2 rounded-[26px] bg-gradient-to-br from-[#eef8b8] to-leaf px-4 py-4">
            <p className="text-[12px] font-bold text-moss">So klingt es natürlich</p>
            <p className="font-serif text-[22px] leading-snug">{naturalVersion}</p>
            <button type="button" onClick={() => speak(naturalVersion)} className="mt-2.5 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest py-1 pl-1.5 pr-4 text-[14px] font-semibold text-lime">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-forest">
                <Icon name="play" size={12} />
              </span>
              Anhören
            </button>
          </div>

          {correct.map((c, i) => (
            <p key={i} className="mt-3.5 text-[13px] text-sage">
              <Highlight>Richtig</Highlight> {c.explanation.replace(/^Richtig!\s*/, "")}
            </p>
          ))}

          <div className="mt-4 flex gap-2.5">
            <Button
              variant="quiet"
              className="flex-1"
              onClick={() => {
                setFeedback(false);
                rec.reset();
              }}
            >
              Nochmal
            </Button>
            <ButtonLink href="/" className="flex-1">
              Weiter →
            </ButtonLink>
          </div>
        </section>
      )}
    </div>
  );
}

/** Zeigt nur den geänderten Teil zweier Sätze (gemeinsamer Anfang und Ende werden abgeschnitten). */
function diffPart(a: string, b: string) {
  if (a === b) return { from: a, to: b };
  const wa = a.split(" ");
  const wb = b.split(" ");
  let s = 0;
  while (s < wa.length && s < wb.length && wa[s] === wb[s]) s++;
  let e = 0;
  while (e < wa.length - s && e < wb.length - s && wa[wa.length - 1 - e] === wb[wb.length - 1 - e]) e++;
  const from = wa.slice(s, wa.length - e).join(" ");
  const to = wb.slice(s, wb.length - e).join(" ");
  return { from: from || a, to: to || b };
}
