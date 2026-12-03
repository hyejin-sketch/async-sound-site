"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { useStackCover } from "./useStackCover";
import { FloatingChips } from "./FloatingChips";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useStackCover(heroRef);

  return (
    <section
      ref={heroRef}
      id="top"
      className="hero-pin relative flex w-full flex-col justify-center overflow-hidden bg-white px-5 pt-28 pb-16 md:px-10 lg:px-16"
    >
      <FloatingChips count={4} />
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="display-heading max-w-3xl font-medium capitalize text-[#868686]"
        >
          From Nature to Sound
        </motion.h1>

        <Reveal delay={0.4} className="max-w-xl">
          <p className="text-base leading-relaxed text-[#868686] md:text-lg">
            ASYNC is a modular sound object project inspired by Ryuichi
            Sakamoto. Natural sounds are translated into forms, colors, and
            textures, allowing users to combine sound chips and create their
            own soundscapes.
          </p>
          <p className="font-kr mt-4 text-sm leading-relaxed text-[#868686] md:text-base">
            ASYNC는 류이치 사카모토의 음악에서 영감을 받은 모듈형 사운드
            오브제 프로젝트입니다. 자연의 소리를 형태와 색상, 질감으로
            재해석한 사운드 칩을 조합해 자신만의 사운드 풍경을 만들 수
            있습니다.
          </p>
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1 }}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.3em] text-[#868686] uppercase"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-6 w-px bg-[#868686]"
        />
      </motion.div>
    </section>
  );
}
