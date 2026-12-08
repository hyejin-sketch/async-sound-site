"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { SectionHeading } from "../SectionHeading";
import { useActiveCardIndex, useRegisterCardVisibility } from "../CardStackContext";
import { useCardRise } from "../useCardRise";
import { FloatingChips } from "../FloatingChips";
import { TriangleOne, TriangleTwo, TriangleThree } from "../TriangleSVG";

// Card 04 shares the exact same .stack-card/.stack-card__bg/.stack-card__inner
// shell as cards 01–03 (see StackSection and useCardRise) — a plain
// absolute layer inside the one shared sticky .cards-stage, staggered
// into place by useCardRise's --rise transform, with the same --peek-idx
// (3) top offset that leaves 01–03's own top strips showing through
// underneath it. A separate, standalone sticky pin for just this card
// cannot keep those strips visible: position:sticky only ever stays
// "stuck" while its OWN containing block still has scroll room left, so
// once .cards-stage-wrap's room for 01–03 is used up, their sticky box is
// permanently released — a later, separate sticky region further down
// the page cannot bring them back. Staying inside this one shared stage
// is what keeps all four bands physically on screen together the whole
// time.
//
// Once risen (index(4) <= step, i.e. scrollY has passed roughly
// ENTRANCE_STEPS * 100vh — see cardStepFromScroll/riseFor), this card
// stays the front layer for a further PIN_STEPS * 100svh of scroll-
// through (.cards-stage-wrap's own height is ENTRANCE_STEPS*100svh +
// PIN_STEPS*100svh — see globals.css), during which its OWN progress
// (0→1 across that range, read straight off window.scrollY — never a
// separate element's rect) drives which of the 3 sub-cards is current.
const ENTRANCE_STEPS = 4;
const PIN_STEPS = 3; // 300svh

// Content swaps in discrete steps, not a continuous scroll-scrubbed
// reveal: p<0.30 shows step 0 (Observe), 0.30–0.58 step 1 (Translate),
// 0.58–0.84 step 2 (Compose), and the last 16% (0.84–1.00) holds step 2
// complete before the stage releases — long enough that Compose is never
// skipped past before it is fully visible.
const STEP_BOUNDARIES = [0.3, 0.58, 0.84];

function clamp01(v: number) {
  return Math.min(Math.max(v, 0), 1);
}

function stepFromProgress(p: number) {
  if (p < STEP_BOUNDARIES[0]) return 0;
  if (p < STEP_BOUNDARIES[1]) return 1;
  return 2;
}

// PLACEHOLDER COPY — no section-level intro paragraph existed in this
// component before (neither in the committed version nor any earlier
// revision this session); replace with real copy.
const INTRO_COPY = {
  en: "Three principles shape how natural sound becomes visual form.",
  kr: "자연의 소리가 시각적 형태가 되는 과정을 세 가지 원칙으로 담았습니다.",
};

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
  const cardRef = useRef<HTMLElement>(null);
  const markVisible = useRegisterCardVisibility();
  // See StackSection: only the truly front-most card (highest currently-
  // visible index) gets the backdrop-filter, not every card whose peek
  // sliver happens to be on screen.
  const isActive = useActiveCardIndex() === 3;
  const [step, setStep] = useState(0);

  useCardRise(cardRef, 4, 88);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const spy = new IntersectionObserver(
      ([entry]) => markVisible(3, entry.isIntersecting),
      { threshold: 0 }
    );
    spy.observe(el);
    return () => spy.disconnect();
  }, [markVisible]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 900px)").matches;
    // Both the pin and the step-by-step swap are skipped outright: the
    // CSS fallback (see globals.css's reduced-motion/900px blocks) lays
    // every step out side by side, fully visible, with no scroll tracking
    // needed at all.
    if (reduceMotion || isMobile) return;

    let ticking = false;
    let lastStep = -1;

    // Reads only — window.scrollY, nothing else — then writes only if the
    // computed step actually changed, so re-entering the same step while
    // scrolling doesn't re-trigger the CSS cross-fade.
    function tick() {
      ticking = false;
      const vh = window.innerHeight;
      if (vh <= 0) return;
      const p = clamp01(
        (window.scrollY - ENTRANCE_STEPS * vh) / (PIN_STEPS * vh)
      );
      const next = stepFromProgress(p);
      if (next === lastStep) return;
      lastStep = next;
      setStep(next);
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
  }, []);

  const triangles = [TriangleOne, TriangleTwo, TriangleThree];

  return (
    <section
      ref={cardRef}
      id="values"
      className="stack-card"
      style={
        {
          zIndex: 4,
          "--tint": "212,245,176",
          "--rise": "88svh",
          "--peek-idx": 3,
        } as CSSProperties
      }
    >
      <div
        className={`stack-card__bg${isActive ? " stack-card__bg--visible" : ""}`}
        aria-hidden="true"
      />
      <div className="stack-card__inner">
        <FloatingChips count={4} />
        <div className="card-pad-x mx-auto flex h-full w-full max-w-[1600px] flex-col">
          <div className="values-pin__header">
            <SectionHeading number="04" title="Our Values" align="numberRight" />
          </div>

          <div className="values-pin__intro">
            <p className="card-copy__en leading-snug text-[#111111]">
              {INTRO_COPY.en}
            </p>
            <p className="font-kr card-copy__kr leading-snug text-[#111111]">
              {INTRO_COPY.kr}
            </p>
          </div>

          <div className="values-pin__gap" aria-hidden="true" />

          <div className="values-step-stage">
            {CARD_COPY.map((copy, i) => {
              const Triangle = triangles[i];
              return (
                <div key={copy.label} className={`step${step === i ? " is-on" : ""}`}>
                  <h3 className="step__title card-heading font-medium text-[#202020]">
                    {copy.label}
                  </h3>
                  <div className="step__triangle">
                    <Triangle className="h-full w-full" />
                  </div>
                  <div className="step__copy">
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

          <div className="values-pin__bottom-space" aria-hidden="true" />
        </div>

        <div className="values-step-indicator" aria-hidden="true">
          {CARD_COPY.map((copy, i) => (
            <span
              key={copy.label}
              className={`values-step-dot${step === i ? " is-on" : ""}`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          ))}
        </div>
      </div>
      <div className="stack-card__progress" aria-hidden="true">
        04 / 04
      </div>
    </section>
  );
}
