"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BottomSheet, Button, ButtonLink, cx, Highlight, Icon, RoundLink } from "@/components/ui";
import { segmentAt, segmentParagraphs, speechText } from "@/lib/article";
import { speak, stopSpeaking, useNaturalVoice } from "@/lib/speak";
import { shortDate } from "@/lib/format";
import { markRead, unmarkRead } from "@/lib/progress";
import { collection, verbs } from "@/lib/sample-data";
import { useProgress } from "@/lib/store";
import { FeedbackError, FeedbackPanel, useFeedback } from "@/features/practice/feedback-panel";
import type { Article, Token, Vocab } from "@/lib/types";

const bare = (s: string) => s.toLowerCase().replace(/^(el|la|los|las) /, "").split(" / ")[0].trim();

const SPEEDS = [
  { label: "1×", speed: 1 },
  { label: "0,85×", speed: 0.85 },
  { label: "0,7×", speed: 0.7 },
];

export function ArticleView({ article }: { article: Article }) {
  const segs = useMemo(() => segmentParagraphs(article.paragraphs), [article]);
  const text = useMemo(() => speechText(article.paragraphs), [article]);

  const [open, setOpen] = useState<string | null>(null);
  const { progress, update } = useProgress();
  const naturalVoice = useNaturalVoice();
  const [answers, setAnswers] = useState<string[]>(() => article.questions.map(() => ""));
  const fb = useFeedback("read");
  const answered = answers.map((a, i) => (a.trim() ? `${i + 1}) ${a.trim()}` : "")).filter(Boolean).join("\n");
  const checkAnswers = () =>
    fb.run({
      task: `Fragen zum Text „${article.title}“: ${article.questions.map((q, i) => `${i + 1}) ${q}`).join(" ")}`,
      answer: answered,
    });
  const readOn = progress.read[article.slug];

  const inCollection = (key: string, t: Token) =>
    progress.added.some((v) => v.id === `tok:${article.slug}:${key}`) || collection.some((v) => bare(v.es) === bare(t.lemma));
  const toggleWord = (key: string, t: Token) => {
    const id = `tok:${article.slug}:${key}`;
    update((p) => {
      if (p.added.some((v) => v.id === id)) return { ...p, added: p.added.filter((v) => v.id !== id) };
      const v: Vocab = {
        id,
        es: t.lemma,
        de: t.de,
        pos: t.pos,
        exampleEs: t.example ?? "",
        exampleDe: t.exampleDe ?? t.context,
        region: t.region,
        regionNote: t.regionNote,
        stage: 0,
        sourceText: article.title,
      };
      return { ...p, added: [...p.added, v] };
    });
  };
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [pos, setPos] = useState(-1);

  const stop = useCallback(() => {
    stopSpeaking();
    setPlaying(false);
  }, []);
  useEffect(() => stop, [stop]);

  const play = (from = 0) => {
    const ok = speak(text.slice(from), {
      speed: SPEEDS[speed].speed,
      onBoundary: (i) => setPos(from + i),
      onEnd: () => {
        setPlaying(false);
        setPos(-1);
      },
    });
    setPlaying(ok);
  };

  const active = pos >= 0 ? segmentAt(segs, pos) : undefined;
  const audioPct = pos >= 0 ? Math.min(100, Math.round((pos / text.length) * 100)) : 0;
  const tok = open ? article.tokens[open] : undefined;

  return (
    <div className="fade-in px-5 pt-5">
      <div className="flex h-11 items-center justify-between">
        <RoundLink href="/lesen" label="Zurück zum Magazin" icon="back" />
        <span className="font-serif text-[20px] italic">{article.kicker}</span>
        <span className={cx("rounded-full px-2.5 py-1 text-[12px] font-semibold", readOn ? "bg-leaf" : "bg-paper")}>{readOn ? `✓ ${shortDate(readOn)}` : article.level}</span>
      </div>

      <h1 className="mt-6 text-[40px] leading-[1.02]">{article.title}</h1>
      <p className="mb-4 mt-2 text-[14px] text-moss">{article.intro}</p>

      {/* Audio */}
      <div className="mb-5 flex items-center gap-3 rounded-full bg-paper p-2">
        <button
          type="button"
          aria-label={playing ? "Pause" : "Vorlesen"}
          onClick={() => (playing ? stop() : play(0))}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-lime disabled:opacity-40"
        >
          <Icon name={playing ? "pause" : "play"} size={16} />
        </button>
        <div className="min-w-0 flex-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-[#e3e9e6]">
            <div className="h-1.5 rounded-full bg-gradient-to-r from-[#b9dc86] to-lime-strong transition-[width] duration-300" style={{ width: `${audioPct}%` }} />
          </div>
          <p className="mt-1 text-[12px] text-sage">{playing ? "Lies mit – das aktuelle Wort ist markiert" : naturalVoice ? "Natürliche Stimme · Mexiko" : "Stimme des Geräts"}</p>
        </div>
        <button
          type="button"
          aria-label="Sprechtempo ändern"
          onClick={() => {
            setSpeed((s) => (s + 1) % SPEEDS.length);
            if (playing) stop();
          }}
          className="bg-lime-grad h-11 min-w-[54px] rounded-full px-2 text-[13px] font-bold"
        >
          {SPEEDS[speed].label}
        </button>
      </div>

      {/* Text */}
      <div className="font-serif text-[22px] leading-[1.5]">
        {segs.map((para, pi) => (
          <p key={pi} className={pi ? "mt-3" : ""}>
            {para.map((s, si) => {
              if (!s.isWord) return <span key={si}>{s.text}</span>;
              const spoken = active === s;
              if (!s.key) return <span key={si} className={cx(spoken && "spoken")}>{s.text}</span>;
              const t = article.tokens[s.key];
              return (
                <button
                  key={si}
                  type="button"
                  onClick={() => setOpen(s.key!)}
                  className={cx("word", t?.isNew && "word-new", open === s.key && "word-active", spoken && "spoken")}
                >
                  {s.text}
                </button>
              );
            })}
          </p>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-sage">
        Tippe auf ein unterstrichenes Wort. <span className="rounded bg-[#eef8b8] px-1">Hinterlegt</span> = neu heute.
      </p>

      {/* Gelesen */}
      <div className="mt-5 flex items-center gap-3 rounded-[26px] bg-paper p-2 pl-4">
        <p className="flex-1 text-[14px] text-moss">{readOn ? `Gelesen am ${shortDate(readOn)}` : "Fertig mit dem Text?"}</p>
        {readOn ? (
          <Button variant="quiet" onClick={() => update((p) => unmarkRead(p, article.slug))} className="min-h-11 px-4 text-[14px]">
            Rückgängig
          </Button>
        ) : (
          <Button onClick={() => update((p) => markRead(p, article.slug))} className="min-h-11 px-5 text-[14px]">
            <Icon name="check" size={16} stroke={2.2} /> Als gelesen markieren
          </Button>
        )}
      </div>

      {/* Fragen */}
      <section className="mt-7 rounded-[32px] bg-paper p-5">
        <h2 className="mb-1 text-[28px] italic">Preguntas</h2>
        <p className="mb-3 text-[13px] text-sage">Antworte frei auf Spanisch – ganze Sätze sind nicht nötig.</p>
        <ol className="space-y-4">
          {article.questions.map((q, i) => (
            <li key={i}>
              <label htmlFor={`q${i}`} className="mb-1.5 block font-serif text-[19px] leading-snug">
                {q}
              </label>
              <textarea
                id={`q${i}`}
                rows={2}
                value={answers[i]}
                onChange={(e) => setAnswers((a) => a.map((x, j) => (j === i ? e.target.value : x)))}
                placeholder="Tu respuesta …"
                className="w-full resize-none rounded-[18px] bg-mist px-4 py-3 text-[16px] outline-none focus:ring-2 focus:ring-forest"
              />
            </li>
          ))}
        </ol>
        <Button onClick={checkAnswers} disabled={!answered || fb.busy} className="mt-4 w-full">
          {fb.busy ? "Die KI liest mit …" : "Antworten prüfen →"}
        </Button>
        <FeedbackError error={fb.error} />
        {fb.result && (
          <div className="mt-5 border-t border-line pt-4">
            <FeedbackPanel answer={answered} result={fb.result} />
          </div>
        )}
        <ButtonLink href="/sprechen" variant="quiet" className="mt-4 w-full">
          Weiter zum Sprechen →
        </ButtonLink>
      </section>

      {/* Wortfenster */}
      <BottomSheet open={!!tok} onClose={() => setOpen(null)} label={tok ? `Wort: ${tok.lemma}` : "Wort"}>
        {tok && open && (
          <>
            <div className="flex items-center gap-3 pr-12">
              <h2 className="text-[40px] leading-none">{tok.lemma}</h2>
              <button
                type="button"
                aria-label="Aussprache anhören"
                onClick={() => speak(tok.lemma.replace(/^(el|la|los|las) /, ""), { speed: 0.9 })}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest text-lime"
              >
                <Icon name="sound" size={17} stroke={1.9} />
              </button>
            </div>
            <p className="mb-3 mt-1.5 text-[16px]">
              <Highlight>{tok.de}</Highlight>{" "}
              <span className="text-[13px] text-sage">
                · {tok.pos}
                {tok.isNew ? " · neu heute" : ""}
              </span>
            </p>
            {tok.regionNote && (
              <p className="mb-3 text-[13px] text-moss">
                <span className="mr-1 rounded-full border border-fog px-2 py-0.5 font-semibold">{tok.region === "es" ? "Spanien" : "Lateinamerika"}</span>
                {tok.regionNote}
              </p>
            )}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[20px] bg-mist px-3.5 py-3">
                <p className="text-[12px] font-bold text-sage">Im Text</p>
                <p className="text-[14px]">{tok.context}</p>
              </div>
              {tok.example && (
                <div className="rounded-[20px] bg-mist px-3.5 py-3">
                  <p className="text-[12px] font-bold text-sage">Beispiel</p>
                  <p className="font-serif text-[18px] leading-tight">{tok.example}</p>
                  {tok.exampleDe && <p className="mt-0.5 text-[12px] text-sage">{tok.exampleDe}</p>}
                </div>
              )}
            </div>
            <div className="mt-4 flex gap-2.5">
              {inCollection(open, tok) && !progress.added.some((v) => v.id === `tok:${article.slug}:${open}`) ? (
                <span className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-leaf text-[15px] font-semibold">✓ Schon in deiner Sammlung</span>
              ) : (
                <Button variant={inCollection(open, tok) ? "quiet" : "lime"} className={cx("flex-1", inCollection(open, tok) && "bg-leaf")} onClick={() => toggleWord(open, tok)}>
                  {inCollection(open, tok) ? "✓ In deiner Sammlung" : "Zu meinen Vokabeln ↗"}
                </Button>
              )}
              {verbs[open] && (
                <Link href={`/vokabeln?verb=${encodeURIComponent(open)}`} className="inline-flex min-h-12 items-center rounded-full bg-mist px-5 text-[15px] font-semibold">
                  Verbkarte
                </Link>
              )}
            </div>
          </>
        )}
      </BottomSheet>
    </div>
  );
}
