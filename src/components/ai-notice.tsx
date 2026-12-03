"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AiError } from "@/lib/ai/types";

const text: Record<AiError, string> = {
  "not-configured": "Die KI ist noch nicht eingerichtet. Sobald der API-Schlüssel in Vercel hinterlegt ist, funktioniert das hier.",
  login: "Bitte einmal anmelden, damit die KI für dich arbeitet.",
  failed: "Die KI hat gerade nicht geantwortet. Versuch es gleich noch einmal.",
  offline: "Keine Verbindung zum Internet.",
};

export function AiNotice({ error }: { error: AiError }) {
  const path = usePathname();
  return (
    <div role="status" className="fade-in rounded-[20px] bg-clay px-4 py-3 text-[14px] text-clay-ink">
      {text[error]}{" "}
      {error === "login" && (
        <Link href={`/login?next=${encodeURIComponent(path)}`} className="font-semibold underline underline-offset-2">
          Zur Anmeldung
        </Link>
      )}
    </div>
  );
}
