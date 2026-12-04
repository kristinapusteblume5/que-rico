"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { setAudioMode } from "@/lib/speak";

// Kostenlose Spracherkennung des Browsers (Safari auf dem iPhone, Chrome …).
// Läuft über den Dienst des Geräteherstellers; etwas ungenauer als OpenAI
// und glättet manchmal Fehler – deshalb ist der Text danach bearbeitbar.

type Rec = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

const getCtor = (): (new () => Rec) | null => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};

export function useSpeechSupported() {
  return useSyncExternalStore(
    () => () => {},
    () => !!getCtor(),
    () => false,
  );
}

export type SrState = "idle" | "listening" | "done" | "denied" | "error";

export function useSpeechRecognition() {
  const [state, setState] = useState<SrState>("idle");
  const [text, setText] = useState("");
  const [interim, setInterim] = useState("");
  const rec = useRef<Rec | null>(null);
  const finalText = useRef("");

  const start = useCallback(() => {
    const Ctor = getCtor();
    if (!Ctor) return setState("error");
    const r = new Ctor();
    r.lang = "es-MX";
    r.continuous = true;
    r.interimResults = true;
    finalText.current = "";
    setText("");
    setInterim("");
    r.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) finalText.current = `${finalText.current} ${res[0].transcript}`.trim();
        else live += res[0].transcript;
      }
      setText(finalText.current);
      setInterim(live);
    };
    r.onerror = (e) => setState(e.error === "not-allowed" || e.error === "service-not-allowed" ? "denied" : "error");
    r.onend = () => {
      setAudioMode("auto");
      setInterim((live) => {
        if (live) setText((t) => `${t} ${live}`.trim());
        return "";
      });
      setState((s) => (s === "listening" ? "done" : s));
    };
    rec.current = r;
    setAudioMode("play-and-record");
    try {
      r.start();
      setState("listening");
    } catch {
      setState("error");
    }
  }, []);

  const stop = useCallback(() => rec.current?.stop(), []);
  const reset = useCallback(() => {
    rec.current?.abort();
    rec.current = null;
    setText("");
    setInterim("");
    setState("idle");
  }, []);

  useEffect(() => () => rec.current?.abort(), []);

  return { state, text, interim, setText, start, stop, reset };
}
