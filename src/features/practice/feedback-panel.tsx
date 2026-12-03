"use client";

import { useState } from "react";
import { AiNotice } from "@/components/ai-notice";
import { cx, Highlight, Icon, Orb } from "@/components/ui";
import { getFeedback } from "@/lib/ai/client";
import type { AiError, FeedbackRequest, FeedbackResult } from "@/lib/ai/types";
import { addMistakes, logActivity, type Activity } from "@/lib/progress";
import { speak } from "@/lib/speak";
import { useProgress } from "@/lib/store";

/** KI-Feedback holen, Fehler fürs Fehlerprofil speichern und die Aktivität für „Heute“ vermerken. */
export function useFeedback(activity: Activity) {
  const { progress, update } = useProgress();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<FeedbackResult | null>(null);
  const [error, setError] = useState<AiError | null>(null);

  const run = async (req: Omit<FeedbackRequest, "share">) => {
    setBusy(true);
    setError(null);
    const r = await getFeedback({ ...req, share: progress.settings.share });
    setBusy(false);
    if (!r.ok) return setError(r.error);
    setResult(r.data);
    update((p) => logActivity(addMistakes(p, r.data.items), activity));
  };
  const reset = () => {
    setResult(null);
    setError(null);
  };
  return { busy, result, error, run, reset };
}

export function FeedbackPanel({ answer, result, example }: { answer: string; result: FeedbackResult; example?: boolean }) {
  const corrections = result.items.filter((f) => f.category !== "Alternative");
  const hints = result.items.filter((f) => f.category === "Alternative");
  return (
    <div className="fade-in">
      {example && (
        <p className="mb-3 rounded-2xl bg-mist px-3.5 py-2.5 text-[12px] text-moss">
          Beispiel-Feedback: So sieht die Auswertung aus. Mit eingerichtetem OpenAI-Schlüssel wird deine echte Aufnahme ausgewertet.
        </p>
      )}
      <p className="text-[12px] font-bold text-sage">Deine Antwort</p>
      <p className="mb-4 font-serif text-[21px] leading-snug">{answer}</p>

      <div className="flex items-baseline justify-between">
        <h2 className="text-[28px] italic">Feedback</h2>
        <span className="text-[13px] text-sage">
          {corrections.length === 0 ? "keine Fehler" : `${corrections.length} ${corrections.length === 1 ? "Korrektur" : "Korrekturen"}`}
          {hints.length > 0 && ` · ${hints.length} ${hints.length === 1 ? "Hinweis" : "Hinweise"}`}
        </span>
      </div>
      <p className="text-[14px] text-moss">{result.overall}</p>

      {result.items.length > 0 && (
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
                  <span className={f.category === "Alternative" ? "" : "text-clay-ink line-through"}>{f.original}</span> → <strong className="font-semibold">{f.corrected}</strong>
                </p>
                <p className="mt-0.5 text-[13px] text-sage">{f.explanation}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {result.natural && result.natural.trim() !== answer.trim() && (
        <div className="mt-2 rounded-[26px] bg-gradient-to-br from-[#eef8b8] to-leaf px-4 py-4">
          <p className="text-[12px] font-bold text-moss">So klingt es natürlich</p>
          <p className="font-serif text-[22px] leading-snug">{result.natural}</p>
          <button type="button" onClick={() => speak(result.natural)} className="mt-2.5 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest py-1 pl-1.5 pr-4 text-[14px] font-semibold text-lime">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-forest">
              <Icon name="play" size={12} />
            </span>
            Anhören
          </button>
        </div>
      )}

      {result.correct.map((c, i) => (
        <p key={i} className="mt-3 text-[13px] text-sage">
          <Highlight>Gut</Highlight> {c}
        </p>
      ))}
    </div>
  );
}

export function FeedbackError({ error }: { error: AiError | null }) {
  return error ? (
    <div className="mt-3">
      <AiNotice error={error} />
    </div>
  ) : null;
}
