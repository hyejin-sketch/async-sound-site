"use client";

import { ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  range?: number;
};

// Scroll-linked movement was removed per feedback; this now just lays
// out its children so every call site keeps working unchanged.
export function Parallax({ children, className }: ParallaxProps) {
  return <div className={className}>{children}</div>;
}
