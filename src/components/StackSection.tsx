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
import { useRegisterCardVisibility } from "./CardStackContext";
import { useStackCover } from "./useStackCover";

type StackSectionProps = {
  children: ReactNode;
  tint: string;
  id?: string;
  index: number;
  total: number;
  isLast?: boolean;
};

function setRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (!ref) return;
  if (typeof ref === "function") ref(node);
  else (ref as MutableRefObject<T | null>).current = node;
}

// Plain siblings, each permanently position:sticky — no per-card wrapper.
// A sticky element can only stay pinned while its OWN containing block
// still has room below it. Wrapping each card in its own short container
// caps that room at the wrapper's height, so the card unsticks and slides
// away BEFORE the next one has actually finished rising over it — which
// is exactly "cards don't overlap, they just scroll past in sequence".
// With no wrapper, each card's containing block is the shared .stack-wrap
// spanning the whole stack, so it stays stuck for as long as anything is
// still below it — i.e. permanently — which is what makes later cards
// pile on top of it instead of it sliding away underneath them.
//
// Each card's own height is 160svh (not just one viewport), so it takes
// that much scroll before the next card starts rising — but only the top
// ~100svh-peek*n of that is ever painted (.stack-card__bg/__inner are
// sized to just that): the rest is blank runway, always below the
// viewport while this card is stuck, that exists only to pace when the
// next card begins.
export const StackSection = forwardRef<HTMLElement, StackSectionProps>(
  function StackSection(
    { children, tint, id, index, total, isLast = false },
    forwardedRef
  ) {
    const cardRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const markVisible = useRegisterCardVisibility();

    useStackCover(cardRef, !isLast);

    useEffect(() => {
      const el = cardRef.current;
      if (!el) return;
      const spy = new IntersectionObserver(
        ([entry]) => {
          markVisible(index, entry.isIntersecting);
          bgRef.current?.classList.toggle(
            "stack-card__bg--visible",
            entry.isIntersecting
          );
        },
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
          { zIndex: index + 1, "--tint": tint, "--peek-n": index } as CSSProperties
        }
      >
        <div ref={bgRef} className="stack-card__bg" aria-hidden="true" />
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
