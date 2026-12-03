"use client";

import { MouseEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";

// "about" is permanently the active link — it no longer tracks scroll
// position or which stacked card is on top.
const links = [
  { label: "about", href: "#about" },
  { label: "product", href: "#values" },
  { label: "Experience", href: "#soundscape" },
  { label: "shop", href: "#contact" },
];

const inactivePill =
  "flex h-[35px] items-center justify-center rounded-full border border-black bg-white/90 px-5 text-sm capitalize tracking-tight text-black transition-colors duration-200 hover:bg-white";

// html uses scroll-behavior: auto (smooth fights the section scroll-snap
// mid-gesture); anchor links opt into a smooth move individually instead.
function handleAnchorClick(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute("href");
  if (!href || !href.startsWith("#")) return;
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6"
    >
      <nav
        className={`flex items-center gap-1.5 rounded-full border border-black/10 px-2 py-2 transition-all duration-300 md:gap-2 ${
          scrolled ? "bg-white/70 shadow-lg shadow-black/5 backdrop-blur-xl" : "bg-white/40 backdrop-blur-md"
        }`}
      >
        <a
          href="#top"
          onClick={handleAnchorClick}
          className={`${inactivePill} font-semibold tracking-wide`}
        >
          ASYNC
        </a>
        {links.map((link) =>
          link.label === "about" ? (
            <a
              key={link.label}
              href={link.href}
              onClick={handleAnchorClick}
              aria-current="page"
              className="hidden h-[35px] items-center justify-center rounded-full bg-black px-5 text-sm font-semibold capitalize tracking-tight text-white sm:flex"
            >
              {link.label}
            </a>
          ) : (
            <span
              key={link.label}
              aria-disabled="true"
              title="Coming soon"
              className={`hidden cursor-default select-none sm:flex ${inactivePill}`}
            >
              {link.label}
            </span>
          )
        )}
      </nav>
    </motion.header>
  );
}
