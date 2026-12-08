"use client";

import { MouseEvent } from "react";
import { motion } from "framer-motion";

const links = [
  { label: "about", href: "#about" },
  { label: "Experience", href: "#soundscape" },
  { label: "shop", href: "#contact" },
];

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
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6"
    >
      <nav className="flex items-center gap-x-8 md:gap-x-12">
        <a
          href="#top"
          onClick={handleAnchorClick}
          className="flex h-[35px] items-center justify-center rounded-full bg-black px-5 text-sm font-semibold tracking-wide text-white"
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
              className="hidden text-sm font-medium capitalize tracking-tight text-black sm:flex"
            >
              {link.label}
            </a>
          ) : (
            <span
              key={link.label}
              aria-disabled="true"
              title="Coming soon"
              className="hidden cursor-default select-none text-sm font-medium capitalize tracking-tight text-black sm:flex"
            >
              {link.label}
            </span>
          )
        )}
      </nav>
    </motion.header>
  );
}
