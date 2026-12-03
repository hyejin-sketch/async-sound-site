"use client";

import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  number: string;
  title: string;
  align?: "numberLeft" | "numberRight";
};

export function SectionHeading({
  number,
  title,
  align = "numberLeft",
}: SectionHeadingProps) {
  const numberEl = (
    <Reveal delay={0}>
      <span className="display-heading display-heading--card font-light text-[#111111]">
        {number}
      </span>
    </Reveal>
  );
  const titleEl = (
    <Reveal delay={0.1}>
      <span className="display-heading display-heading--card font-light text-[#111111]">
        {title}
      </span>
    </Reveal>
  );

  return (
    <div className="section-header">
      <div className="flex items-baseline justify-between gap-6">
        {align === "numberLeft" ? (
          <>
            {numberEl}
            {titleEl}
          </>
        ) : (
          <>
            {titleEl}
            {numberEl}
          </>
        )}
      </div>
      <div className="rule-line mt-3" />
    </div>
  );
}
