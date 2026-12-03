"use client";

import { RefObject, useEffect } from "react";

// Drives a --cover (0 → 1) CSS variable by reading the *next* sibling's
// position each frame — purely native scroll + requestAnimationFrame, no
// scroll-jacking. Position-based (not area/ratio-based) so it stays correct
// even when the next sibling is much taller than one viewport (e.g. the
// 300svh pin wrapper for section 04).
export function useStackCover(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const nextEl = el.nextElementSibling as HTMLElement | null;
    if (!nextEl) return;

    let ticking = false;
    let lastCover = "";

    function update() {
      ticking = false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const top = nextEl!.getBoundingClientRect().top;
      const cover = Math.min(Math.max(1 - top / vh, 0), 1).toFixed(3);
      if (cover === lastCover) return;
      lastCover = cover;
      el!.style.setProperty("--cover", cover);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [ref, enabled]);
}
