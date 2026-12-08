"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

// The base layer of .cards-stage — always at rest, z-index 0 (see
// globals.css: .hero-layer). Its own content stays inside the top ~44% of
// the screen on purpose (tight top padding + compact line-heights below);
// the rest of this box is intentionally empty — that space is where cards
// 01–04's own peeking bands already sit, painted over it by z-index, not
// drawn by Hero at all.
//
// A real 2-column grid (1 : 1.25), not flex+justify-between — that was
// the "huge empty gap on the left" bug: with only two flex children,
// justify-between pins the SECOND one flush to the right edge regardless
// of its own width, instead of to the start of its own column.
export function Hero() {
  return (
    <section id="top" className="hero-layer relative flex w-full flex-col">
      <div className="relative z-[1] grid grid-cols-[1fr_1.25fr] items-start gap-x-10 pt-[clamp(80px,11vh,112px)]">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="pl-[2.5vw] text-[clamp(1.1rem,2.3vw,1.9rem)] font-medium leading-tight whitespace-nowrap text-[#111111]"
        >
          From Nature To Sound
        </motion.h1>

        <Reveal delay={0.4} className="max-w-[52ch] justify-self-start">
          <p className="text-sm leading-[1.6] text-[#111111] md:text-base">
            ASYNC is a modular sound object project inspired by Ryuichi
            Sakamoto. Natural sounds are translated into forms, colors, and
            textures.
          </p>
          <p className="font-kr mt-[18px] text-sm leading-[1.6] text-[#111111] md:text-base">
            ASYNC는 류이치 사카모토의 음악에서 영감을 받은 모듈형 사운드
            오브제 프로젝트입니다. 자연의 소리를 형태와 색상, 질감으로
            재해석합니다.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
