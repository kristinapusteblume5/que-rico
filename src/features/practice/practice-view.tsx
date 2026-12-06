"use client";

import { useState } from "react";
import { Hills } from "@/components/hills";
import { Button, ButtonLink, cx, Icon } from "@/components/ui";
import { AiNotice } from "@/components/ai-notice";
import { transcribeAudio } from "@/lib/ai/client";
import type { AiError, FeedbackResult } from "@/lib/ai/types";
import { logActivity, mistakeStats } from "@/lib/progress";
import { naturalVersion, promptPool, sampleAnswer, sampleFeedback } from "@/lib/sample-data";
import { todaysPrompts, type PromptKind } from "@/lib/learning";
import { useProgress } from "@/lib/store";
import { FeedbackError, FeedbackPanel, useFeedback } from "./feedback-panel";

/** Beispiel für Sprachaufnahmen, solange es noch keine Transkription gibt. */
const EXAMPLE: FeedbackResult = {
  overall: "Gut verständlich und lebendig erzählt. Zwei Stellen lohnen sich:",
  items: sampleFeedback
    .filter((f) => f.category !== "Korrekt")
    .map((f) => ({ ...f, topic: f.topic ?? "", category: f.category as Exclude<typeof f.category, "Korrekt"> })),
  natural: naturalVersion,
  correct: ["„Es muy tranquilo“ (Charakter → ser) und „estoy feliz“ (Gefühl → estar)."],
};
import { mmss, useRecorder } from "./use-recorder";
import { useSpeechRecognition, useSpeechSupported } from "./use-speech-recognition";
import { useNaturalVoice } from "@/lib/speak";

export function PracticeView() {
  const [pi, setPi] = useState(0);
  const [mode, setMode] = useState<"speak" | "write">("speak");
  const [text, setText] = useState("");
  const [example, setExample] = useState(false);
  const rec = useRecorder();
  const { progress, update, ready } = useProgress();
  const fb = useFeedback("speak");
  const [shift, setShift] = useState<Partial<Record<PromptKind, number>>>({});
  const prompts = todaysPrompts(progress, new Date(), shift);
  const prompt = prompts[pi];
  const focus = mistakeStats(progress).find((m) => m.label !== m.category)?.label;

  const choose = (i: number) => {
    setPi(i);
    clear();
  };
  const another = () => {
    setShift((sh) => ({ ...sh, [prompt.kind]: (sh[prompt.kind as PromptKind] ?? 0) + 1 }));
    clear();
  };
  const clear = () => {
    setExample(false);
    fb.reset();
    setText("");
    rec.reset();
    setTranscript(null);
    setSttError(null);
    sr.reset();
  };
  const showExample = () => {
    setExample(true);
    update((p) => logActivity(p, "speak"));
  };
  const [transcript, setTranscript] = useState<string | null>(null);
  const [transcribing, setTranscribing] = useState(false);
  const [sttError, setSttError] = useState<AiError | null>(null);
  const runTranscribe = async () => {
    if (!rec.blob) return;
    setTranscribing(true);
    setSttError(null);
    const r = await transcribeAudio(rec.blob);
    setTranscribing(false);
    if (!r.ok) return setSttError(r.error);
    setTranscript(r.data.text);
  };
  const naturalAvailable = useNaturalVoice();
  const speechSupported = useSpeechSupported();
  const sr = useSpeechRecognition();
  // Ohne OpenAI: kostenlose Spracherkennung des Browsers, falls vorhanden
  const useBrowser = !naturalAvailable && speechSupported;
  const again = () => {
    sr.reset();
    setExample(false);
    fb.reset();
    rec.reset();
    setTranscript(null);
    setSttError(null);
  };

  // Die Fragen hängen vom Datum ab: erst auf dem Gerät anzeigen
  if (!ready) return <div className="min-h-dvh" />;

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
          {prompts.map((p, i) => (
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
        <button type="button" onClick={another} className="mt-2 inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-sage hover:bg-paper">
          ↻ Andere Frage
        </button>
      </div>

      {mode === "speak" && useBrowser ? (
        <div className="mx-5 mt-4">
          <div className="relative h-[170px] overflow-hidden rounded-[32px] bg-gradient-to-b from-[#e3ebe9] to-[#d3dde3]">
            <Hills variant="b" className={cx("absolute inset-0 h-full w-full transition-transform duration-700", sr.state === "listening" && "scale-[1.04]")} />
            <span className="absolute left-1/2 top-3.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold">
              {sr.state === "listening" ? "Ich höre zu …" : sr.state === "done" ? "Fertig – prüf den Text" : "Bereit"}
            </span>
          </div>
          <div className="relative -mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => (sr.state === "listening" ? sr.stop() : (fb.reset(), sr.start()))}
              aria-label={sr.state === "listening" ? "Zuhören beenden" : "Sprechen starten"}
              className={cx(
                "inline-flex min-h-14 items-center gap-2.5 rounded-full py-2 pl-2 pr-6 text-[15px] font-bold shadow-[0_10px_24px_#1e3a2626]",
                sr.state === "listening" ? "bg-forest text-lime" : "bg-lime-grad",
              )}
            >
              <span className={cx("grid h-[38px] w-[38px] place-items-center rounded-full", sr.state === "listening" ? "pulse bg-lime text-forest" : "bg-forest text-lime")}>
                <Icon name={sr.state === "listening" ? "stop" : "mic"} size={18} stroke={2} />
              </span>
              {sr.state === "listening" ? "Fertig" : sr.state === "done" ? "Nochmal sprechen" : "Tippen und losreden"}
            </button>
          </div>
          {(sr.state === "listening" || sr.text) && (
            <div className="mt-4">
              <label htmlFor="sr-text" className="mb-1.5 block text-[12px] font-bold text-sage">
                {sr.state === "listening" ? "Live mitgeschrieben" : "Das habe ich verstanden – korrigier es, falls ich mich verhört habe"}
              </label>
              <textarea
                id="sr-text"
                rows={3}
                lang="es"
                readOnly={sr.state === "listening"}
                value={sr.state === "listening" ? `${sr.text} ${sr.interim}`.trim() : sr.text}
                onChange={(e) => sr.setText(e.target.value)}
                className="w-full resize-none rounded-[22px] bg-paper px-4 py-3 font-serif text-[20px] leading-snug outline-none focus:ring-2 focus:ring-forest"
              />
            </div>
          )}
          {sr.state === "done" && (
            <Button onClick={() => fb.run({ task: prompt.prompt, answer: sr.text, focus })} disabled={!sr.text.trim() || fb.busy} className="mt-3 w-full">
              {fb.busy ? "Die KI liest mit …" : "Feedback holen →"}
            </Button>
          )}
          {sr.state === "denied" && <p className="mt-3 text-center text-[13px] text-clay-ink">Kein Mikrofon-Zugriff. Erlaube ihn in den Einstellungen deines Browsers.</p>}
          {sr.state === "error" && <p className="mt-3 text-center text-[13px] text-clay-ink">Die Spracherkennung hat nicht geklappt. Versuch es nochmal oder schreib deine Antwort.</p>}
          <FeedbackError error={fb.error} />
          <p className="mt-3 text-center text-[12px] text-sage">Kostenlose Spracherkennung deines Geräts. Dabei werden kleine Fehler manchmal automatisch geglättet.</p>
        </div>
      ) : mode === "speak" ? (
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
              <div className="space-y-3 text-left">
                <audio controls src={rec.url} className="w-full" />
                {transcript === null ? (
                  <Button onClick={runTranscribe} disabled={transcribing} className="w-full">
                    {transcribing ? "Ich höre zu …" : "Auswerten →"}
                  </Button>
                ) : (
                  <>
                    <label htmlFor="transcript" className="block text-[12px] font-bold text-sage">
                      Das habe ich verstanden – du kannst es korrigieren, falls ich mich verhört habe
                    </label>
                    <textarea
                      id="transcript"
                      rows={3}
                      lang="es"
                      value={transcript}
                      onChange={(e) => setTranscript(e.target.value)}
                      className="w-full resize-none rounded-[22px] bg-paper px-4 py-3 font-serif text-[20px] leading-snug text-forest outline-none focus:ring-2 focus:ring-forest"
                    />
                    <Button onClick={() => fb.run({ task: prompt.prompt, answer: transcript, focus })} disabled={!transcript.trim() || fb.busy} className="w-full">
                      {fb.busy ? "Die KI liest mit …" : "Feedback holen →"}
                    </Button>
                    <FeedbackError error={fb.error} />
                  </>
                )}
                {sttError && (
                  <>
                    <AiNotice error={sttError} />
                    {sttError === "not-configured" && (
                      <Button variant="quiet" onClick={showExample} className="w-full">
                        Beispiel-Feedback ansehen
                      </Button>
                    )}
                  </>
                )}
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
            {/* Die Beispielantwort passt nur zur Café-Frage */}
            {prompt.prompt === promptPool["Persönlich"][0].prompt && (
              <Button variant="quiet" onClick={() => setText(sampleAnswer)} className="px-4">
                Beispiel
              </Button>
            )}
            <Button onClick={() => fb.run({ task: prompt.prompt, answer: text, focus })} disabled={!text.trim() || fb.busy} className="flex-1">
              {fb.busy ? "Die KI liest mit …" : "Feedback holen →"}
            </Button>
          </div>
          <FeedbackError error={fb.error} />
        </div>
      )}

      {(example || fb.result) && (
        <section className="mx-3 mt-5 rounded-[34px] bg-paper px-5 py-5">
          <FeedbackPanel answer={example ? sampleAnswer : mode === "speak" ? (useBrowser ? sr.text : transcript ?? "") : text} result={example ? EXAMPLE : fb.result!} example={example} />
          <div className="mt-4 flex gap-2.5">
            <Button variant="quiet" className="flex-1" onClick={again}>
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
