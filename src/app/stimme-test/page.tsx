"use client";

// Testseite für die Sprachausgabe auf dem Gerät: zeigt, was der Browser kann und was beim Vorlesen passiert.

import { useEffect, useState } from "react";
import { Button, RoundLink } from "@/components/ui";
import { setAudioMode } from "@/lib/speak";

type Info = { synth: boolean; voices: number; spanish: string[]; audioSession: string };

export default function Page() {
  const [info, setInfo] = useState<Info | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const add = (m: string) => setLog((l) => [...l, `${new Date().toLocaleTimeString("de-DE")} · ${m}`]);

  useEffect(() => {
    const read = () => {
      const synth = "speechSynthesis" in window;
      const voices = synth ? window.speechSynthesis.getVoices() : [];
      const s = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
      setInfo({
        synth,
        voices: voices.length,
        spanish: voices.filter((v) => v.lang.startsWith("es")).map((v) => `${v.name} (${v.lang})`),
        audioSession: s ? s.type : "nicht vorhanden",
      });
    };
    read();
    if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = read;
  }, []);

  const test = (withVoice: boolean) => {
    try {
      setAudioMode("playback");
      const synth = window.speechSynthesis;
      add(`Start · sprechend=${synth.speaking} wartend=${synth.pending} pausiert=${synth.paused}`);
      if (synth.speaking || synth.pending) synth.cancel();
      if (synth.paused) synth.resume();
      const u = new SpeechSynthesisUtterance("Hola Krissi, ¿cómo estás hoy?");
      u.lang = "es-MX";
      if (withVoice) {
        const v = synth.getVoices().find((x) => x.lang.replace("_", "-") === "es-MX") ?? synth.getVoices().find((x) => x.lang.startsWith("es"));
        if (v) u.voice = v;
        add(`Stimme: ${v ? v.name : "keine spanische gefunden"}`);
      }
      u.onstart = () => add("▶ spricht");
      u.onend = () => add("■ fertig");
      u.onerror = (e) => add(`✕ Fehler: ${e.error}`);
      (window as unknown as { __u?: unknown }).__u = u;
      synth.speak(u);
      add("speak() aufgerufen");
    } catch (e) {
      add(`✕ Ausnahme: ${String(e)}`);
    }
  };

  const beep = () => {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      const o = ctx.createOscillator();
      o.frequency.value = 660;
      o.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.4);
      add("Ton abgespielt (0,4 Sek.)");
    } catch (e) {
      add(`✕ Ton: ${String(e)}`);
    }
  };

  return (
    <div className="px-5 pt-5">
      <div className="flex h-11 items-center gap-3">
        <RoundLink href="/fortschritt" label="Zurück" icon="back" />
        <span className="font-serif text-[22px] italic">Stimme testen</span>
      </div>
      <section className="mt-5 rounded-[28px] bg-paper p-5 text-[14px]">
        <p>Vorlese-Funktion: {info ? (info.synth ? "vorhanden" : "fehlt") : "…"}</p>
        <p>Stimmen gesamt: {info?.voices ?? "…"}</p>
        <p>Spanische Stimmen: {info ? info.spanish.join(", ") || "keine" : "…"}</p>
        <p>Audio-Modus: {info?.audioSession ?? "…"}</p>
      </section>
      <div className="mt-4 grid gap-2.5">
        <Button onClick={() => test(true)}>Test mit spanischer Stimme</Button>
        <Button variant="quiet" onClick={() => test(false)}>
          Test ohne Stimmenwahl
        </Button>
        <Button variant="quiet" onClick={beep}>
          Piepton (prüft die Lautsprecher)
        </Button>
      </div>
      <section className="mt-4 rounded-[28px] bg-paper p-5">
        <p className="mb-2 text-[12px] font-bold text-sage">Protokoll</p>
        {log.length === 0 ? <p className="text-[13px] text-sage">Noch nichts getestet.</p> : log.map((l, i) => <p key={i} className="font-mono text-[12px]">{l}</p>)}
      </section>
    </div>
  );
}
