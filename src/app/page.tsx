import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Section01 } from "@/components/sections/Section01";
import { Section02 } from "@/components/sections/Section02";
import { Section03 } from "@/components/sections/Section03";
import { OurValues } from "@/components/sections/OurValues";
import { Footer } from "@/components/Footer";
import { ActiveCardProvider } from "@/components/CardStackContext";

// Snap markers across the whole 820svh stage (see globals.css's
// .cards-stage-wrap, which this total must stay in sync with): first the
// 4 entrance transitions (hero settling, then cards 01–04 rising) at
// 100svh each, then card 04's own 420svh scroll-through for its 3 reveal
// thresholds (see OurValues.tsx's STEP_BOUNDARIES) plus the final
// release — spaced to match those fractions of the 420svh pin, not
// evenly. Real DOM markers (not sticky), so scroll-snap-stop:always can
// force a fast flick to stop at every one in turn instead of skipping
// past several.
const ENTRANCE_SVH = 400;
const PIN_SVH = 420;
const PIN_BOUNDARIES = [0.2, 0.37, 0.54];
const STAGE_TOTAL_SVH = ENTRANCE_SVH + PIN_SVH;
const SNAP_OFFSETS_SVH = [
  0,
  100,
  200,
  300,
  ENTRANCE_SVH,
  ...PIN_BOUNDARIES.map((b) => ENTRANCE_SVH + b * PIN_SVH),
  STAGE_TOTAL_SVH,
];

export default function Home() {
  return (
    <ActiveCardProvider>
      <Navbar />
      <main className="relative">
        <div className="cards-stage-wrap">
          <div className="cards-stage">
            <Hero />
            <Section01 />
            <Section02 />
            <Section03 />
            <OurValues />
          </div>
          <div className="snap-point-layer" aria-hidden="true">
            {SNAP_OFFSETS_SVH.map((offset) => (
              <div
                key={offset}
                className="snap-point"
                style={{ top: `${(offset / STAGE_TOTAL_SVH) * 100}%` }}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </ActiveCardProvider>
  );
}
