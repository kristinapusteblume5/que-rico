"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { dailySteps } from "@/lib/learning";
import { useFlow } from "@/lib/flow";
import { useProgress } from "@/lib/store";
import { cx, Icon } from "./ui";

/** Leiste oben während der Tageslektion: Schritt x von n und „Weiter“. */
export function FlowBar() {
  return (
    <Suspense>
      <Bar />
    </Suspense>
  );
}

function Bar() {
  const path = usePathname() || "/";
  const modus = useSearchParams().get("modus");
  const { flow, stop } = useFlow();
  const { progress, ready } = useProgress();
  if (!flow || !ready || path === "/") return null;

  const steps = dailySteps(progress, flow.mode);
  // „Neue Wörter“ und „Wiederholen“ teilen sich eine Seite, der Modus unterscheidet sie
  const i = steps.findIndex(
    (s) => (path === s.path || path.startsWith(s.path + "/")) && (s.path !== "/vokabeln/wiederholen" || s.href.includes(`modus=${modus}`)),
  );
  if (i < 0) return null;
  const current = steps[i];
  const doneCount = steps.filter((s) => s.done).length;
  const next = [...steps.slice(i + 1), ...steps.slice(0, i)].find((s) => !s.done);

  return (
    <div className="sticky top-0 z-30 px-3 pt-2" style={{ paddingTop: "max(env(safe-area-inset-top), 8px)" }}>
      <div className="flex items-center gap-2 rounded-full bg-forest py-1.5 pl-4 pr-1.5 text-paper shadow-[0_8px_24px_#1e3a2633]">
        <div className="min-w-0 flex-1">
          <p className="whitespace-nowrap text-[11px] text-[#c9d6cd]">
            Lektion {i + 1}/{steps.length}
          </p>
          <div className="mt-1 flex gap-1">
            {steps.map((s, j) => (
              <span key={s.id} className={cx("h-1 flex-1 rounded-full", s.done ? "bg-lime" : j === i ? "bg-white/60" : "bg-white/20")} />
            ))}
          </div>
        </div>
        {next ? (
          <Link
            href={next.href}
            className={cx("inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full px-3.5 text-[13px] font-semibold", current.done ? "bg-lime-grad text-forest" : "bg-white/15")}
          >
            {current.done ? "Weiter" : "Überspringen"}: {next.title.length > 14 ? next.title.slice(0, 13) + "…" : next.title}
            <Icon name="chevron" size={14} />
          </Link>
        ) : (
          <Link href="/" onClick={stop} className="bg-lime-grad inline-flex min-h-10 shrink-0 items-center rounded-full px-4 text-[13px] font-semibold text-forest">
            {doneCount === steps.length ? "Geschafft ✓" : "Zu Heute"}
          </Link>
        )}
        <button type="button" onClick={stop} aria-label="Tageslektion beenden" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#c9d6cd] hover:bg-white/10">
          <Icon name="close" size={16} />
        </button>
      </div>
    </div>
  );
}
