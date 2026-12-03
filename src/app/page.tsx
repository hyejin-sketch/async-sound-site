import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Section01 } from "@/components/sections/Section01";
import { Section02 } from "@/components/sections/Section02";
import { Section03 } from "@/components/sections/Section03";
import { OurValues } from "@/components/sections/OurValues";
import { Footer } from "@/components/Footer";
import { ActiveCardProvider } from "@/components/CardStackContext";

export default function Home() {
  return (
    <ActiveCardProvider>
      <Navbar />
      <main className="relative">
        <div className="stack-wrap">
          <Hero />
          <Section01 />
          <Section02 />
          <Section03 />
          <OurValues />
        </div>
      </main>
      <Footer />
    </ActiveCardProvider>
  );
}
