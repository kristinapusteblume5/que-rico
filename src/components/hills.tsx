"use client";

import { useId } from "react";

/** Weiche, körnige Hügel – das Bildmotiv der App. */
export function Hills({ variant = "a", className }: { variant?: "a" | "b"; className?: string }) {
  const id = useId().replace(/:/g, "");
  const front = variant === "a" ? "M-10 210c20-40 70-62 130-50 40 8 70 30 100 50z" : "M-10 210c30-34 80-46 140-34 50 10 90 26 130 34z";
  const back =
    variant === "a"
      ? "M-10 210C60 205 120 60 200 42c40-9 70 50 100 90 20 26 40 40 60 50v28z"
      : "M-10 210c40-12 70-82 110-104 30-16 50 22 70 0 25-28 40-68 70-62 35 6 60 104 116 138v28z";
  return (
    <svg viewBox="0 0 346 210" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eaf88f" />
          <stop offset="0.45" stopColor="#b9dc86" />
          <stop offset="1" stopColor="#7f9fae" />
        </linearGradient>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fb3c6" />
          <stop offset="1" stopColor="#536b85" />
        </linearGradient>
        <filter id={`g${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.6" result="s" />
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" result="m" />
          <feBlend in="s" in2="m" mode="multiply" result="b" />
          <feComposite in="b" in2="s" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#g${id})`}>
        <path d={back} fill={`url(#b${id})`} />
        <path d={front} fill={`url(#f${id})`} />
      </g>
    </svg>
  );
}
