"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { cx } from "@/lib/cx";
export { cx };

/* ------------------------------- Icons ------------------------------- */

const paths: Record<string, ReactNode> = {
  today: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M5.2 18.8l1.4-1.4M17.4 6.6l1.4-1.4" />
    </>
  ),
  read: <path d="M3.5 5.5c3-1 5.5-.8 8.5 1v13c-3-1.8-5.5-2-8.5-1zM20.5 5.5c-3-1-5.5-.8-8.5 1v13c3-1.8 5.5-2 8.5-1z" />,
  vocab: (
    <>
      <rect x="4" y="3.5" width="13" height="17" rx="2" />
      <path d="M8 8h5M8 12h5M20 7v12.5a1.5 1.5 0 0 1-1.5 1.5H8" />
    </>
  ),
  grammar: <path d="M4 19.5 9.5 4.5h1L16 19.5M6.2 14h7.6M18 9v10.5" />,
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </>
  ),
  pen: <path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4" />,
  play: <path d="M8 5.5v13l10-6.5z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
      <rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
    </>
  ),
  stop: <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" stroke="none" />,
  sound: <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4.5 4.5 0 0 1 0 6" />,
  back: <path d="M14.5 5.5 8 12l6.5 6.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="M5 12.5 10 17l9-10" />,
  chevron: <path d="M9.5 5.5 16 12l-6.5 6.5" />,
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.5-4.5" />
    </>
  ),
  replay: <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4" />,
  plus: <path d="M12 5v14M5 12h14" />,
};

export function Icon({ name, size = 22, stroke = 1.8, className }: { name: string; size?: number; stroke?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* ------------------------------ Buttons ------------------------------ */

const roundCls = "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-forest transition-colors hover:bg-white";

export function RoundLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <Link href={href} aria-label={label} className={roundCls}>
      <Icon name={icon} size={20} />
    </Link>
  );
}

export function RoundButton({ label, icon, onClick, className }: { label: string; icon: string; onClick?: () => void; className?: string }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={cx(roundCls, className)}>
      <Icon name={icon} size={20} />
    </button>
  );
}

type BtnVariant = "lime" | "quiet" | "dark";
const btnCls = (v: BtnVariant) =>
  cx(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-[filter,background-color] disabled:opacity-40",
    v === "lime" && "bg-lime-grad shadow-lime text-forest hover:brightness-[1.03]",
    v === "quiet" && "bg-mist text-forest hover:bg-fog",
    v === "dark" && "bg-forest text-lime hover:bg-moss",
  );

export function Button({ variant = "lime", className, ...rest }: { variant?: BtnVariant } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cx(btnCls(variant), className)} {...rest} />;
}

export function ButtonLink({
  variant = "lime",
  className,
  href,
  children,
  onClick,
}: {
  variant?: BtnVariant;
  className?: string;
  href: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link href={href} onClick={onClick} className={cx(btnCls(variant), className)}>
      {children}
    </Link>
  );
}

/* ------------------------------ Bausteine ----------------------------- */

export function Highlight({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-lime px-2.5 py-0.5 font-semibold text-forest">{children}</span>;
}

export function Sheet({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cx("mx-3 rounded-[34px] bg-paper px-5 py-5", className)}>{children}</section>;
}

export function SheetTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-1 flex items-baseline justify-between gap-3">
      <h2 className="text-[28px] italic leading-tight">{children}</h2>
      {aside && <span className="text-[13px] text-sage">{aside}</span>}
    </div>
  );
}

export function Orb({ tone, size = 38 }: { tone: "lime" | "green" | "blue" | "clay"; size?: number }) {
  return <span aria-hidden="true" className={cx("orb", `orb-${tone}`)} style={{ width: size, height: size }} />;
}

export function StageBar({ level, of = 3 }: { level: number; of?: number }) {
  return (
    <span className="inline-flex gap-1" aria-label={`Stufe ${level} von ${of}`}>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={cx("h-1.5 w-5 rounded-full", i < level ? "bg-forest" : "bg-fog")} />
      ))}
    </span>
  );
}

/** Bottom Sheet über dem Inhalt (z. B. Wortfenster). */
export function BottomSheet({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open || typeof document === "undefined") return null;
  // Portal an <body>, damit Animationen der Seite die feste Position nicht verschieben
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={label}>
      <button type="button" aria-label="Schließen" onClick={onClose} className="absolute inset-0 bg-forest/15" />
      <div className="sheet-in pb-safe relative max-h-[88dvh] w-full max-w-[480px] overflow-y-auto rounded-t-[34px] bg-paper px-6 pt-3.5 shadow-[0_-12px_40px_#1e3a261f]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-fog" />
        <RoundButton label="Schließen" icon="close" onClick={onClose} className="absolute right-3.5 top-3.5 bg-mist" />
        {children}
        <div className="h-4" />
      </div>
    </div>,
    document.body,
  );
}
