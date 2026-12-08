"use client";

import Image from "next/image";
import { StackSection } from "../StackSection";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { Parallax } from "../Parallax";
import { FloatingChips } from "../FloatingChips";

export function Section02() {
  return (
    <StackSection id="rhythms" index={1} total={4} tint="238,212,247" riseOffsetSvh={64}>
      <FloatingChips count={3} />
      <div className="card-pad-x mx-auto flex h-full min-h-0 w-full max-w-[1600px] flex-col pb-10">
        <div className="shrink-0">
          <SectionHeading number="02" title="Natural Rhythms" align="numberRight" />
        </div>

        <div className="flex min-h-0 flex-1 items-center">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1fr]">
            <Parallax range={32} className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src="/assets/image-3.webp"
                alt="바다와 고래"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </Parallax>

            <div className="flex flex-col gap-2">
              <div className="flex gap-6">
                <div className="relative h-32 w-1/2 overflow-hidden rounded-xl sm:h-40">
                  <Image
                    src="/assets/rectangle-335.webp"
                    alt="산맥"
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 w-1/2 overflow-hidden rounded-xl sm:h-40">
                  <Image
                    src="/assets/image-2029.webp"
                    alt="나뭇잎"
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <Reveal delay={0.1}>
                <p className="text-xs font-medium tracking-wide text-[#111111] uppercase">
                  It All Begins with Sound
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#111111] md:text-base">
                  Inspired by the music of Ryuichi Sakamoto, ASYNC began with
                  the desire to experience natural sounds in a new way. By
                  reinterpreting the diverse rhythms and flows of nature into
                  individual sound modules, ASYNC allows users to freely
                  combine sound chips of different forms and textures to
                  create their own soundscapes.
                </p>
                <p className="font-kr mt-2 text-sm leading-[1.55] text-[#111111]">
                  류이치 사카모토의 음악에서 영감을 받은 ASYNC는 자연의 소리를
                  새로운 방식으로 경험하기 위해 시작되었습니다. 바람에 흔들리는
                  갈대, 잔잔하게 밀려오는 파도, 숲속의 새소리처럼 자연에는
                  저마다 다른 리듬과 흐름이 존재합니다.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </StackSection>
  );
}
