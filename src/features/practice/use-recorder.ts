"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { setAudioMode } from "@/lib/speak";

// Sprachaufnahme im Browser. Die Aufnahme bleibt vorerst auf dem Gerät;
// in Schritt 5 wird sie zur Transkription (Speech-to-Text) an den Server geschickt.

export type RecState = "idle" | "recording" | "done" | "denied" | "unsupported";

export function useRecorder() {
  const [state, setState] = useState<RecState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const start = useCallback(async () => {
    if (typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setState("unsupported");
      return;
    }
    try {
      setAudioMode("play-and-record");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunks.current = [];
      mr.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setAudioMode("auto");
        const b = new Blob(chunks.current, { type: mr.mimeType || "audio/webm" });
        setBlob(b);
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(b);
        });
        setState("done");
      };
      rec.current = mr;
      mr.start();
      setSeconds(0);
      setState("recording");
      clear();
      timer.current = setInterval(() => {
        setSeconds((s) => {
          // nach 2 Minuten automatisch stoppen (Größe für die Transkription)
          if (s + 1 >= 120 && rec.current?.state === "recording") {
            clear();
            rec.current.stop();
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      setState("denied");
    }
  }, []);

  const stop = useCallback(() => {
    clear();
    if (rec.current?.state === "recording") rec.current.stop();
  }, []);

  const reset = useCallback(() => {
    stop();
    setUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return null;
    });
    setSeconds(0);
    setBlob(null);
    setState("idle");
  }, [stop]);

  useEffect(() => () => clear(), []);

  return { state, seconds, url, blob, start, stop, reset };
}

export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
