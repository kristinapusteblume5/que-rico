"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx, Icon } from "./ui";

const items = [
  { href: "/", label: "Heute", icon: "today" },
  { href: "/lesen", label: "Lesen", icon: "read" },
  { href: "/vokabeln", label: "Vokabeln", icon: "vocab" },
  { href: "/grammatik", label: "Grammatik", icon: "grammar" },
  { href: "/sprechen", label: "Sprechen", icon: "mic" },
];

export function BottomNav() {
  const path = usePathname() || "/";
  // In der Wiederholung bleibt die Navigation weg, damit nichts ablenkt.
  if (path.startsWith("/vokabeln/wiederholen")) return null;
  const isActive = (href: string) => (href === "/" ? path === "/" || path.startsWith("/fortschritt") : path.startsWith(href));

  return (
    <nav aria-label="Hauptnavigation" className="pb-safe fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[480px] rounded-t-[30px] bg-paper shadow-[0_-6px_24px_#1e3a2612]">
      <ul className="flex h-[78px] items-center justify-between px-4">
        {items.map((it) => {
          const on = isActive(it.href);
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                aria-label={it.label}
                aria-current={on ? "page" : undefined}
                className={cx(
                  "flex h-[50px] items-center justify-center rounded-full transition-all",
                  on ? "bg-lime-grad shadow-lime gap-2 pl-4 pr-5 text-[14px] font-semibold" : "w-[46px] text-forest hover:bg-mist",
                )}
              >
                <Icon name={it.icon} size={on ? 19 : 22} stroke={on ? 1.9 : 1.7} />
                {on && <span>{it.label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
