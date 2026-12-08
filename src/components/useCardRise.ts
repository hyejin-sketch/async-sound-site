"use client";

import { RefObject, useEffect } from "react";

// All five layers (hero + cards 01–04) live absolutely inside the one
// shared sticky .cards-stage box, so "how far scrolled into the stage" is
// just the page's own scrollY — the stage is the first thing on the page,
// so its document top is always 0. No per-element position to measure.
// Card 04 (OurValues) calls this too, same as 01–03 — it stays in this
// same shared stage rather than a separate sticky region of its own, so
// 01–03's peeking top strips stay on screen underneath it (see
// .stack-card__bg's comment in globals.css).
//
// step is a single whole number, 0–4: how many cards are currently risen.
// Recomputed fresh from scrollY every frame (never accumulated, no
// Math.max, no one-shot observer), so it is exactly as correct scrolling
// up as scrolling down.
export function cardStepFromScroll(scrollY: number, vh: number) {
  if (vh <= 0) return 0;
  return Math.min(4, Math.max(0, Math.round(scrollY / vh)));
}

// A card's rise has three states, by its relation to the current step —
// never an in-between value:
//   index <= step   → 0        (already passed, or the one in front now)
//   index >  step, step === 0  → its own peeking rest offset (the only
//                                 moment all four bands are stacked at the
//                                 bottom of the first screen)
//   index >  step, step  >  0  → 110svh — fully OFF-screen, not just back
//                                 at its small peek offset. Without this,
//                                 every later card still sat partly on
//                                 screen (e.g. 58svh) once card 1 had
//                                 risen, slicing through its content —
//                                 exactly the "card won't go all the way
//                                 down" bug.
export function riseFor(index: number, step: number, restOffsetSvh: number) {
  if (index <= step) return 0;
  if (step === 0) return restOffsetSvh;
  return 110;
}

export function useCardRise(
  ref: RefObject<HTMLElement | null>,
  index: number,
  restOffsetSvh: number
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 900px)").matches;
    if (reduceMotion || isMobile) {
      el.style.setProperty("--rise", "0svh");
      return;
    }

    let ticking = false;
    let last: number | null = null;

    function tick() {
      ticking = false;
      const vh = window.innerHeight;
      const step = cardStepFromScroll(window.scrollY, vh);
      const rise = riseFor(index, step, restOffsetSvh);
      if (rise === last) return;
      last = rise;
      el!.style.setProperty("--rise", `${rise}svh`);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(tick);
    }

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", tick);
    };
  }, [ref, index, restOffsetSvh]);
}
