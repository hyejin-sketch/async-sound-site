"use client";

import {
  CSSProperties,
  MutableRefObject,
  ReactNode,
  Ref,
  forwardRef,
  useEffect,
  useRef,
} from "react";
import { useActiveCardIndex, useRegisterCardVisibility } from "./CardStackContext";
import { useCardRise } from "./useCardRise";

type StackSectionProps = {
  children: ReactNode;
  tint: string;
  id?: string;
  index: number;
  total: number;
  /** Resting translateY offset (in svh) before this card's turn comes. */
  riseOffsetSvh: number;
};

function setRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (!ref) return;
  if (typeof ref === "function") ref(node);
  else (ref as MutableRefObject<T | null>).current = node;
}

// A plain absolute layer inside the shared .cards-stage box (see
// globals.css) — not individually sticky. Every card shares the exact
// same screen position from the first frame, stacked purely by z-index,
// which is what lets all four peeking bands already be in place at
// scrollY=0 with no separate preview DOM: this IS the card, just
// translated down via --rise (useCardRise) until its turn comes.
export const StackSection = forwardRef<HTMLElement, StackSectionProps>(
  function StackSection(
    { children, tint, id, index, total, riseOffsetSvh },
    forwardedRef
  ) {
    const cardRef = useRef<HTMLElement>(null);
    const markVisible = useRegisterCardVisibility();
    // Peeking bands mean several cards are geometrically on screen at once
    // (a thin sliver each) — isActive singles out the one actually on top
    // (the highest currently-visible index; see CardStackContext), so only
    // IT pays for backdrop-filter instead of every peeking card at once.
    const isActive = useActiveCardIndex() === index;

    useCardRise(cardRef, index + 1, riseOffsetSvh);

    useEffect(() => {
      const el = cardRef.current;
      if (!el) return;
      const spy = new IntersectionObserver(
        ([entry]) => markVisible(index, entry.isIntersecting),
        { threshold: 0 }
      );
      spy.observe(el);
      return () => spy.disconnect();
    }, [index, markVisible]);

    return (
      <section
        ref={(node: HTMLElement | null) => {
          cardRef.current = node;
          setRef(forwardedRef, node);
        }}
        id={id}
        className={`stack-card${index === 0 ? " stack-card--first" : ""}`}
        style={
          {
            zIndex: index + 1,
            "--tint": tint,
            "--rise": `${riseOffsetSvh}svh`,
            "--peek-idx": index,
          } as CSSProperties
        }
      >
        <div
          className={`stack-card__bg${isActive ? " stack-card__bg--visible" : ""}`}
          aria-hidden="true"
        />
        <div className="stack-card__inner">
          {children}
          <div className="stack-card__progress" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>
        </div>
      </section>
    );
  }
);
