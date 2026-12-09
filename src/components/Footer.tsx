"use client";

import { Reveal } from "./Reveal";

// 71.9svh tall (.band--footer — see globals.css), its own coordinate
// plane: every left/top below is a literal Figma percentage measured
// against that 71.9svh height, same absolute-positioning system every
// other section uses.
export function Footer() {
  return (
    <footer
      id="contact"
      className="snap-footer relative z-50 mx-auto w-full max-w-[1600px] bg-[#fafafa]"
    >
      <div className="band band--footer text-sm text-[#111111]">
        <Reveal className="band__el footer-brand">
          <p className="font-medium">Sound Object Project</p>
          <p className="text-[#868686]">MODULAR SOUND SYSTEM</p>
        </Reveal>

        <Reveal delay={0.1} className="band__el footer-contact-title">
          <p className="font-medium">Based in Seoul, KR</p>
        </Reveal>

        <Reveal delay={0.12} className="band__el footer-contact-links">
          {/* One flex column per label+value pair (gap-1, 4px) instead of
              one flat list with an mt-2 patch between groups — the outer
              gap-4 (16px) is then the ONLY thing separating the Email
              group from the Insta group, not a combination of the two. */}
          <div className="flex flex-col gap-4 text-[#868686]">
            <div className="flex flex-col gap-1">
              <span>Email</span>
              <a href="mailto:hello@async.studio" className="hover:text-black">
                hello@async.studio
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span>Insta</span>
              <a
                href="https://instagram.com/async.sound"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black"
              >
                @async.sound
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="band__el band__el--r footer-p1">
          <p className="footer-body text-[#868686]">
            <span className="line">
              ASYNC is a modular sound object project that explores the relationship between
            </span>
            <span className="line">
              nature, sound, and interaction. Natural sounds are translated into forms, colors,
            </span>
            <span className="line">
              and textures, allowing each sound chip to carry its own rhythm and character.
            </span>
          </p>
        </Reveal>

        <Reveal delay={0.25} className="band__el band__el--r footer-p2">
          <p className="footer-body text-[#868686]">
            <span className="line">
              Through selecting and combining different sounds, ASYNC creates
            </span>
            <span className="line">
              new soundscapes and expands the way sound can be experienced.
            </span>
          </p>
        </Reveal>

        <span className="band__el band__el--r footer-sq-blue" style={{ background: "#3da3f6" }} aria-hidden="true" />
        <span
          className="band__el band__el--r footer-sq-pink rounded-full"
          style={{ background: "#ed3d86" }}
          aria-hidden="true"
        />

        {/* One flex row, not two independently left/right-positioned
            headings — "Get in Touch" sizes to its own natural content
            width (never wraps, never gets clipped by a box narrower
            than its own rendered text at a wide viewport) and "©26"
            is genuinely right-anchored, growing left into free space
            instead of overflowing a fixed-width box positioned from
            the left. See .footer-bottom in globals.css. */}
        <div className="band__el footer-bottom">
          <Reveal delay={0.1}>
            <h2 className="giant-heading font-light text-[#111111]">Get in Touch</h2>
          </Reveal>

          <Reveal delay={0.15}>
            <h2 className="giant-heading font-light text-[#111111]">©26</h2>
          </Reveal>
        </div>

        <span className="band__el footer-tri-yellow" aria-hidden="true" />
        <span className="band__el band__el--r footer-sq-green" aria-hidden="true" />
      </div>
    </footer>
  );
}
