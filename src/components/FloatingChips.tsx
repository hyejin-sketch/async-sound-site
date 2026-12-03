"use client";

import { useEffect, useRef } from "react";

const PALETTE = [
  "#2962ff",
  "#ff2d87",
  "#00c853",
  "#ff6b00",
  "#ffe600",
  "#7c4dff",
  "#00bcd4",
  "#c6ff4f",
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

type FloatingChipsProps = {
  /** How many squares (kept light — 3–4 per section). */
  count?: number;
  className?: string;
};

// Purely decorative color squares: fade/rise in the first time they enter
// the viewport, then drift slowly forever. pointer-events: none and a
// negative z-index keep them behind content and out of the way of clicks.
//
// Built with plain DOM calls inside an effect (never React state) so the
// random layout never has to exist during render — Next's Cache Components
// would otherwise try to bake Math.random() into the prerendered HTML, and
// a render-time setState would trigger a redundant extra render for no
// benefit, since nothing here needs to re-render once mounted.
export function FloatingChips({ count = 4, className }: FloatingChipsProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const chips: HTMLElement[] = [];
    for (let i = 0; i < count; i++) {
      const size = rand(9, 14);
      const tall = Math.random() < 0.18;
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];

      const chip = document.createElement("span");
      chip.className = "fchip";
      chip.style.left = `${rand(6, 92)}%`;
      chip.style.top = `${rand(10, 84)}%`;
      chip.style.width = `${size}px`;
      chip.style.height = `${tall ? size * 2 : size}px`;
      chip.style.transitionDelay = `${rand(0, 0.9)}s`;

      const fill = document.createElement("span");
      fill.className = "fchip__fill";
      fill.style.background = color;
      fill.style.setProperty("--dx", `${rand(-11, 11)}px`);
      fill.style.setProperty("--dy", `${-rand(8, 26)}px`);
      fill.style.setProperty("--dr", `${rand(-17, 17)}deg`);
      fill.style.setProperty("--cdur", `${rand(5, 10)}s`);
      fill.style.setProperty("--cd", `${rand(0, 2)}s`);

      chip.appendChild(fill);
      host.appendChild(chip);
      chips.push(chip);

      if (reduceMotion) chip.classList.add("fchip--in");
    }

    if (reduceMotion) {
      return () => chips.forEach((chip) => chip.remove());
    }

    const entrance = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fchip--in");
            entrance.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    chips.forEach((chip) => entrance.observe(chip));

    // The infinite drift loop only actually runs while this layer is on
    // screen — animation-play-state defaults to paused (see globals.css)
    // and only this toggle sets it running, so offscreen sections cost
    // nothing on the compositor.
    const visibility = new IntersectionObserver(
      ([entry]) => host.classList.toggle("fchip-layer--visible", entry.isIntersecting),
      { threshold: 0 }
    );
    visibility.observe(host);

    return () => {
      entrance.disconnect();
      visibility.disconnect();
      chips.forEach((chip) => chip.remove());
    };
  }, [count]);

  return (
    <div
      ref={hostRef}
      className={`fchip-layer${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    />
  );
}
