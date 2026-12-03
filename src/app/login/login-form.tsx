"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Hills } from "@/components/hills";
import { Button } from "@/components/ui";
import { refreshVoiceStatus } from "@/lib/speak";

export function LoginForm() {
  const router = useRouter();
  const next = useSearchParams().get("next") || "/";
  const [pw, setPw] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "wrong" | "not-configured">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy");
    const res = await fetch("/api/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: pw }) }).catch(() => null);
    if (res?.ok) {
      await refreshVoiceStatus();
      return router.replace(next.startsWith("/") ? next : "/");
    }
    setState(res?.status === 503 ? "not-configured" : "wrong");
  };

  return (
    <div className="fade-in px-5 pt-10 text-center">
      <p className="font-serif text-[22px] italic">Bienvenida</p>
      <h1 className="text-[56px] leading-none">Anmelden</h1>
      <p className="mx-auto mt-3 max-w-[300px] text-[14px] text-moss">Einmal pro Gerät – danach bleibst du angemeldet. Das schützt die KI-Funktionen vor fremder Nutzung.</p>
      <div className="relative mt-6 h-[150px] overflow-hidden rounded-[32px] bg-gradient-to-b from-[#e3ebe9] to-[#d3dde3]">
        <Hills className="absolute inset-0 h-full w-full" />
      </div>
      <form onSubmit={submit} className="mt-5 rounded-[30px] bg-paper p-5 text-left">
        <label htmlFor="pw" className="mb-2 block font-serif text-[22px] italic">
          Passwort
        </label>
        <input
          id="pw"
          type="password"
          autoComplete="current-password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          className="h-14 w-full rounded-[20px] bg-mist px-4 text-[18px] outline-none focus:ring-2 focus:ring-forest"
        />
        {state === "wrong" && <p className="mt-2 text-[14px] text-clay-ink">Das Passwort stimmt nicht.</p>}
        {state === "not-configured" && <p className="mt-2 text-[14px] text-clay-ink">In Vercel ist noch kein APP_PASSWORD hinterlegt.</p>}
        <Button type="submit" disabled={!pw || state === "busy"} className="mt-4 w-full">
          {state === "busy" ? "Einen Moment …" : "Anmelden →"}
        </Button>
      </form>
    </div>
  );
}
