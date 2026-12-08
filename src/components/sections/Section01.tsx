"use client";

import Image from "next/image";
import { StackSection } from "../StackSection";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { Parallax } from "../Parallax";
import { FloatingChips } from "../FloatingChips";

export function Section01() {
  return (
    <StackSection id="about" index={0} total={4} tint="184,240,248" riseOffsetSvh={52}>
      <FloatingChips count={4} />
      <div className="card-pad-x mx-auto flex h-full min-h-0 w-full max-w-[1600px] flex-col pb-10">
        <div className="shrink-0">
          <SectionHeading number="01" title="Inspired by" align="numberLeft" />
        </div>

        <div className="flex min-h-0 flex-1 items-center">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col gap-2">
              <Parallax range={28} className="relative aspect-[16/9] w-full max-w-md overflow-hidden rounded-2xl">
                <Image
                  src="/assets/image-1980.webp"
                  alt="자연의 사운드 오브제"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </Parallax>

              <Reveal delay={0.1} className="max-w-md">
                <h3 className="name-heading font-medium text-[#111111]">
                  Ryuichi Sakamoto.
                </h3>
                <p className="mt-[10px] text-sm leading-relaxed text-[#111111] md:text-base">
                  Ryuichi Sakamoto was a Japanese composer and artist who
                  explored the boundaries of electronic, classical, and film
                  music. He discovered musical possibilities in the subtle
                  sounds of nature and everyday life, encouraging us to listen
                  more closely to the world around us.
                </p>
                <p className="font-kr mt-2 text-sm leading-[1.55] text-[#111111]">
                  류이치 사카모토는 전자음악, 클래식, 영화음악 등 다양한 장르의
                  경계를 넘나들며 독창적인 음악 세계를 구축한 일본의
                  작곡가이자 예술가입니다. 그는 자연과 일상의 섬세한 소리에서
                  음악적 가능성을 발견하며, 우리를 둘러싼 소리에 더욱 깊이
                  귀 기울이게 합니다.
                </p>
              </Reveal>
            </div>

            {/* max-h caps this tall portrait so a short, wide viewport
                can never make it taller than the body area below the
                header band — otherwise the row centers on an oversized
                image and its top edge bleeds up into the peeking band
                above (the "Vogue photo straddling the bands" bug). */}
            <Parallax range={40} className="relative aspect-[3/4] max-h-[60vh] w-full overflow-hidden rounded-2xl justify-self-center lg:justify-self-end">
              <Image
                src="/assets/image-697.webp"
                alt="Ryuichi Sakamoto"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </Parallax>
          </div>
        </div>
      </div>
    </StackSection>
  );
}
