"use client";

import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer
      id="contact"
      className="snap-footer relative z-50 flex flex-col justify-between gap-16 bg-[#fafafa] px-5 py-16 md:px-10 lg:px-16"
    >
      <div className="grid grid-cols-1 gap-10 text-sm text-[#111111] sm:grid-cols-3">
        <Reveal>
          <p className="font-medium">Sound Object Project</p>
          <p className="text-[#868686]">MODULAR SOUND SYSTEM</p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-medium">Based in Seoul, KR</p>
          <div className="mt-3 flex flex-col gap-1 text-[#868686]">
            <span>Email</span>
            <a href="mailto:hello@async.studio" className="hover:text-black">
              hello@async.studio
            </a>
            <span className="mt-2">Insta</span>
            <a
              href="https://instagram.com/async.sound"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black"
            >
              @async.sound
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="leading-relaxed text-[#868686]">
            ASYNC is a modular sound object project that explores the
            relationship between nature, sound, and interaction. Natural
            sounds are translated into forms, colors, and textures, allowing
            each sound chip to carry its own rhythm and character.
          </p>
          <p className="mt-4 leading-relaxed text-[#868686]">
            Through selecting and combining different sounds, ASYNC creates
            new soundscapes and expands the way sound can be experienced.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} y={50}>
        <div className="flex items-end justify-between">
          <h2 className="giant-heading font-medium text-[#111111]">
            Get in Touch
          </h2>
          <h2 className="giant-heading font-medium text-[#111111]">©26</h2>
        </div>
      </Reveal>
    </footer>
  );
}
