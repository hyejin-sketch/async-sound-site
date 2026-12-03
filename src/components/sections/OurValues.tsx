"use client";

import { CSSProperties, useEffect, useRef } from "react";
import { SectionHeading } from "../SectionHeading";
import { useRegisterCardVisibility } from "../CardStackContext";
import { FloatingChips } from "../FloatingChips";
import { TriangleOne, TriangleTwo, TriangleThree } from "../TriangleSVG";

// Three discrete steps, one per card — each needs exactly one step's
// worth of scroll-through-pin distance (STEP_SVH each) to cross, not a
// continuous drag. .values-pin-wrap is STEP_COUNT+1 (= 4) times 100svh:
// 100svh for the pinned card itself, plus STEP_COUNT*100svh of
// scroll-through runway, so each step boundary falls at an exact
// i/STEP_COUNT fraction of the pin's own 0→1 scroll progress.
const STEP_COUNT = 3;
const STEP_BOUNDARIES = [1 / 3, 2 / 3, 1];
const PIN_RATIO = STEP_COUNT / (STEP_COUNT + 1); // 0.75

function clamp01(v: number) {
  return Math.min(Math.max(v, 0), 1);
}

// One-time setup: measure every edge's real length so stroke-dasharray can
// draw it precisely, and hand that length to CSS as --len. The draw itself
// (stroke-dashoffset) is a plain CSS transition off --step — see
// globals.css — never written to per path/dot/text element per frame.
function primeCardPaths(cardEl: HTMLElement) {
  cardEl.querySelectorAll<SVGPathElement>(".tri-path").forEach((path) => {
    const length = path.getTotalLength();
    path.style.setProperty("--len", String(length));
    path.style.strokeDasharray = String(length);
  });
}

// Writes the single driving value for this card's whole motion: 0 or 1,
// never anything in between — the step has either been crossed or it
// hasn't. Skips the write when it hasn't changed, so re-crossing the same
// boundary while scrolling doesn't re-trigger the CSS transition.
function setCardStep(cardEl: HTMLElement | null, step: number, last: number[], i: number) {
  if (!cardEl) return;
  if (step === last[i]) return;
  last[i] = step;
  cardEl.style.setProperty("--step", String(step));
}

const CARD_COPY = [
  {
    label: "Observe",
    en: "Transforming the characteristics of natural sounds into a visual language.",
    kr: "자연의 소리가 지닌 특성을 시각적 언어로 재해석합니다.",
  },
  {
    label: "Translate",
    en: "Simplifying complex forms into distinctive curves and structures.",
    kr: "복잡한 형상을 고유한 곡선과 구조로 단순화합니다.",
  },
  {
    label: "Compose",
    en: "Combining individual sounds into a soundscape that is entirely your own.",
    kr: "개별의 소리를 모아 자신만의 소리 풍경으로 완성합니다.",
  },
];

export function OurValues() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const cardRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];
  const markVisible = useRegisterCardVisibility();

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const spy = new IntersectionObserver(
      ([entry]) => {
        markVisible(3, entry.isIntersecting);
        bgRef.current?.classList.toggle(
          "stack-card__bg--visible",
          entry.isIntersecting
        );
      },
      { threshold: 0 }
    );
    spy.observe(el);
    return () => spy.disconnect();
  }, [markVisible]);

  useEffect(() => {
    const cards = cardRefs.map((r) => r.current);
    cards.forEach((el) => el && primeCardPaths(el));
    const lastValues = [NaN, NaN, NaN];

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 900px)").matches;

    // Pin released (mobile layout, or reduced motion): finished state, no
    // listeners at all.
    if (reduceMotion || isMobile) {
      cards.forEach((el, i) => setCardStep(el, 1, lastValues, i));
      return;
    }

    let ticking = false;

    function tick() {
      ticking = false;
      const wrapperEl = wrapperRef.current;
      const contentEl = contentRef.current;
      if (!wrapperEl || !contentEl) return;

      // Reads only, once per frame — no scroll-jacking, and no layout
      // writes mixed in with these reads.
      const pinDistance = Math.max(
        wrapperEl.offsetHeight - contentEl.offsetHeight,
        1
      );
      const wrapperTop = wrapperEl.getBoundingClientRect().top;
      const progress = clamp01(-wrapperTop / pinDistance);

      // Writes only, after every read above has already happened. Each
      // card's step is recomputed fresh from the current progress every
      // frame (never accumulated), so scrolling back up un-crosses a
      // boundary and folds that card back to 0 just as directly as
      // crossing it forward played it to 1.
      cards.forEach((el, i) => {
        const step = progress >= STEP_BOUNDARIES[i] ? 1 : 0;
        setCardStep(el, step, lastValues, i);
      });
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triangles = [TriangleOne, TriangleTwo, TriangleThree];

  return (
    <div ref={wrapperRef} id="values" className="values-pin-wrap">
      <div
        ref={contentRef}
        className="stack-card stack-card--pin"
        style={
          {
            zIndex: 4,
            "--tint": "212,245,176",
            "--peek-n": 3,
          } as CSSProperties
        }
      >
        <div ref={bgRef} className="stack-card__bg" aria-hidden="true" />
        <div className="stack-card__inner">
          <FloatingChips count={4} />
          <div className="card-pad-x mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center gap-[9vh] overflow-y-auto py-24">
            <SectionHeading number="04" title="Our Values" align="numberRight" />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CARD_COPY.map((copy, i) => {
                const Triangle = triangles[i];
                return (
                  <div key={copy.label} ref={cardRefs[i]} className="flex flex-col gap-4">
                    <div className="flex aspect-[5/6] w-full flex-col items-center justify-center gap-6 rounded-3xl bg-white p-8 shadow-sm">
                      <h3 className="card-copy-text card-heading font-medium text-[#202020]">
                        {copy.label}
                      </h3>
                      <Triangle className="w-full max-w-[260px]" />
                    </div>
                    <div className="card-copy-text">
                      <p className="card-copy__en leading-snug text-[#111111]">
                        {copy.en}
                      </p>
                      <p className="font-kr card-copy__kr mt-2 leading-snug text-[#111111]">
                        {copy.kr}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="stack-card__progress" aria-hidden="true">
          04 / 04
        </div>
      </div>

      <div className="snap-point-layer" aria-hidden="true">
        {STEP_BOUNDARIES.map((p, i) => (
          <div
            key={i}
            className="snap-point"
            style={{ top: `${p * PIN_RATIO * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
}
