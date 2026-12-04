"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button, cx, RoundLink, Sheet, SheetTitle } from "@/components/ui";
import { activeVocabCount, allVocab } from "@/lib/learning";
import { dayKey } from "@/lib/progress";
import { allArticles } from "@/lib/learning";
import { mistakeStats } from "@/lib/progress";
import { DEFAULT_INTERVALS } from "@/lib/srs";
import { exportProgress, importProgress, useProgress } from "@/lib/store";

const trendText = { weniger: "wird seltener", gleich: "unverändert", mehr: "kommt öfter vor" };

export function ProgressView() {
  const { progress, update } = useProgress();
  const mistakeProfile = mistakeStats(progress);
  const max = Math.max(1, ...mistakeProfile.map((m) => m.count));
  const articles = allArticles(progress);
  const { intervals, share } = progress.settings;
  const setIntervals = (fn: (a: number[]) => number[]) => update((p) => ({ ...p, settings: { ...p.settings, intervals: fn(p.settings.intervals) } }));
  const setShare = (n: number) => update((p) => ({ ...p, settings: { ...p.settings, share: n } }));
  const solid = activeVocabCount(progress);
  const total = allVocab(progress).length;
  const learnDays = Object.values(progress.log).filter((a) => a.length).length;
  const readCount = articles.filter((a) => progress.read[a.slug]).length;
  const fileRef = useRef<HTMLInputElement>(null);
  const [ai, setAi] = useState<{ configured: boolean; authed: boolean } | null>(null);
  useEffect(() => {
    fetch("/api/status")
      .then((r) => r.json())
      .then(setAi)
      .catch(() => setAi(null));
  }, []);
  const logout = async () => {
    await fetch("/api/login", { method: "DELETE" }).catch(() => null);
    setAi((a) => (a ? { ...a, authed: false } : a));
  };
  const [msg, setMsg] = useState("");

  const doExport = () => {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `que-rico-lernstand-${dayKey()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg("Sicherung gespeichert.");
  };
  const doImport = async (file?: File) => {
    if (!file) return;
    const ok = importProgress(await file.text());
    setMsg(ok ? "Lernstand wiederhergestellt." : "Die Datei konnte nicht gelesen werden.");
  };

  return (
    <div className="fade-in">
      <div className="px-5 pt-5">
        <div className="flex h-11 items-center justify-between">
          <RoundLink href="/" label="Zurück zu Heute" icon="back" />
          <span className="font-serif text-[20px] italic">Tu progreso</span>
          <span className="w-11" />
        </div>
        <div className="mt-6 text-center">
          <p className="text-[14px] text-moss">Sicherer Wortschatz</p>
          <p className="font-serif text-[72px] leading-none">
            {solid}
            <span className="text-[28px] text-sage"> Wörter</span>
          </p>
          <p className="mt-1 text-[14px] text-moss">von {total} in deiner Sammlung</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <div className="rounded-[20px] bg-paper px-4 py-3">
            <p className="text-[11px] font-bold text-sage">Lerntage</p>
            <p className="font-serif text-[28px] leading-tight">{learnDays}</p>
          </div>
          <div className="rounded-[20px] bg-paper px-4 py-3">
            <p className="text-[11px] font-bold text-sage">Texte gelesen</p>
            <p className="font-serif text-[28px] leading-tight">
              {readCount} <span className="text-[16px] text-sage">/ {articles.length}</span>
            </p>
          </div>
        </div>
      </div>

      <Sheet className="mt-6">
        <SheetTitle aside="letzte 30 Tage">Deine Fehler</SheetTitle>
        <p className="mb-2 text-[13px] text-sage">
          {mistakeProfile.length
            ? "Aus dem KI-Feedback zu deinen Antworten. Die häufigsten Themen fließen in neue Texte und deinen Fokus auf „Heute“ ein."
            : "Noch keine Daten. Sobald die KI deine Antworten korrigiert, siehst du hier, welche Themen dir noch schwerfallen."}
        </p>
        <ul>
          {mistakeProfile.map((m, i) => (
            <li key={m.label} className={cx("py-3", i < mistakeProfile.length - 1 && "border-b border-line")}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-semibold">{m.label}</p>
                <p className="font-serif text-[22px] leading-none">{m.count}×</p>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-mist">
                <div className={cx("h-2 rounded-full", i === 0 ? "bg-gradient-to-r from-[#b9dc86] to-lime-strong" : "bg-[#b8c6bd]")} style={{ width: `${(m.count / max) * 100}%` }} />
              </div>
              <p className="mt-1 text-[12px] text-sage">
                {m.category} · {trendText[m.trend]} · z. B. {m.example}
              </p>
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet className="mt-3">
        <SheetTitle>Einstellungen</SheetTitle>
        <p className="mt-2 text-[14px] font-semibold">Wiederholungsabstände (Tage)</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {intervals.map((d, i) => (
            <label key={i} className="flex items-center gap-1.5 rounded-full bg-mist py-1 pl-3 pr-1 text-[13px] text-sage">
              Stufe {i + 1}
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={365}
                value={d}
                onChange={(e) => setIntervals((arr) => arr.map((x, j) => (j === i ? Math.max(1, Number(e.target.value) || 1) : x)))}
                className="h-8 w-14 rounded-full bg-paper text-center text-[16px] font-semibold text-forest outline-none focus:ring-2 focus:ring-forest"
              />
            </label>
          ))}
        </div>

        <p className="mt-5 text-[14px] font-semibold">Spanisch in Erklärungen</p>
        <div role="radiogroup" aria-label="Spanisch-Anteil" className="mt-2 grid grid-cols-3 rounded-full bg-mist p-1">
          {["wenig", "gemischt", "viel"].map((l, i) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={share === i}
              onClick={() => setShare(i)}
              className={cx("min-h-10 rounded-full text-[14px] font-semibold", share === i ? "bg-white shadow-[0_2px_8px_#1e3a2614]" : "text-sage")}
            >
              {l}
            </button>
          ))}
        </div>

        <p className="mt-5 text-[14px] font-semibold">Sprachvariante</p>
        <p className="text-[13px] text-sage">Lateinamerika als Basis, Spanien wird gekennzeichnet. vosotros wird gezeigt, aber nicht abgefragt.</p>
        <button
          type="button"
          onClick={() => update((p) => ({ ...p, settings: { ...p.settings, intervals: [...DEFAULT_INTERVALS] } }))}
          className="mt-4 min-h-10 text-[13px] font-semibold text-moss underline-offset-2 hover:underline"
        >
          Abstände zurücksetzen
        </button>
      </Sheet>

      <Sheet className="mt-3">
        <SheetTitle>KI-Coach</SheetTitle>
        <p className="mt-1 text-[14px] text-moss">
          {ai === null
            ? "Status wird geprüft …"
            : !ai.configured
              ? "Noch nicht eingerichtet – in Vercel fehlen der API-Schlüssel oder das Passwort."
              : ai.authed
                ? "Eingerichtet und angemeldet. Korrekturen und neue Texte funktionieren."
                : "Eingerichtet – bitte einmal anmelden."}
        </p>
        {ai?.configured && (
          <div className="mt-3">
            {ai.authed ? (
              <Button variant="quiet" onClick={logout} className="w-full">
                Abmelden
              </Button>
            ) : (
              <Link href="/login?next=/fortschritt" className="bg-lime-grad shadow-lime inline-flex min-h-12 w-full items-center justify-center rounded-full text-[15px] font-semibold">
                Anmelden →
              </Link>
            )}
          </div>
        )}
      </Sheet>

      <Sheet className="mt-3">
        <SheetTitle>Dein Lernstand</SheetTitle>
        <p className="mt-1 text-[13px] text-sage">
          Wird auf diesem Gerät gespeichert. Tipp: Installiere die App über „Teilen → Zum Home-Bildschirm“ – dann bleibt alles sicher erhalten. Eine Sicherung kannst du jederzeit herunterladen.
        </p>
        <div className="mt-3 flex gap-2.5">
          <Button variant="quiet" onClick={doExport} className="flex-1 px-3">
            Sicherung laden
          </Button>
          <Button variant="quiet" onClick={() => fileRef.current?.click()} className="flex-1 px-3">
            Wiederherstellen
          </Button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => doImport(e.target.files?.[0])} />
        </div>
        <Link href="/stimme-test" className="mt-3 inline-flex min-h-10 items-center text-[13px] font-semibold text-moss underline-offset-2 hover:underline">
          Vorlese-Stimme testen →
        </Link>
        {msg && (
          <p role="status" className="mt-2 text-[13px] text-moss">
            {msg}
          </p>
        )}
      </Sheet>
    </div>
  );
}
