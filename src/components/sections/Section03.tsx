"use client";

import Image from "next/image";
import { StackSection } from "../StackSection";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { Parallax } from "../Parallax";
import { FloatingChips } from "../FloatingChips";

export function Section03() {
  return (
    <StackSection id="soundscape" index={2} total={4} tint="252,220,184" riseOffsetSvh={76}>
      <div className="card-pad-x mx-auto flex h-full min-h-0 w-full max-w-[1600px] flex-col pb-10">
        <div className="shrink-0">
          <SectionHeading number="03" title="Soundscape" align="numberLeft" />
        </div>

        <div className="flex min-h-0 flex-1 items-center">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col gap-2">
              <Reveal>
                <p className="text-sm leading-relaxed text-[#111111] md:text-base">
                  We observe the sounds and movements of nature, observing the
                  forms and textures of waves, leaves, stones, and reeds. By
                  simplifying their shapes into distinctive curves, structures,
                  and patterns, we create a visual language for each sound.
                </p>
                <p className="font-kr mt-2 text-sm leading-[1.55] text-[#111111]">
                  우리는 자연에서 발견되는 소리와 움직임에 주목합니다. 파도,
                  나뭇잎, 돌, 갈대와 같은 자연물의 고유한 형태와 질감을
                  관찰하고, 복잡한 형상을 단순화하여 특징적인 곡선과 구조,
                  반복적인 패턴을 추출합니다.
                </p>
              </Reveal>

              <Parallax range={24} className="relative aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-2xl">
                <Image
                  src="/assets/rectangle-326.webp"
                  alt="숲의 질감"
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </Parallax>
            </div>

            <div className="relative">
              <Parallax range={36} className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/assets/image-1996.webp"
                  alt="자연 속 사운드 레코딩"
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover"
                />

                <FloatingChips count={4} />
              </Parallax>

              <Reveal delay={0.15} className="mt-2 max-w-xl">
                <p className="text-lg leading-snug font-light text-[#5b5a57] md:text-2xl">
                  Embrace the pleasant moods found in nature&apos;s performance,
                  expand the sounds of everyday life into new forms of
                  expression
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </StackSection>
  );
}
