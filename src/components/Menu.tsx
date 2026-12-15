"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const links = [
  ["home", "Home"],
  ["day", "Our Day"],
  ["details", "Details"],
  ["countdown", "Countdown"],
  ["love", "With Love"],
];

export default function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-[calc(0.9rem+env(safe-area-inset-top))] right-[max(0.9rem,calc(50%-215px+0.9rem))] z-30 flex flex-col items-end"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="site-menu" aria-label="Menu"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/60 bg-olive/90 text-gold">
        <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden>
          <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav id="site-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="mt-2 w-44 border border-gold/20 bg-olive-deep py-2 shadow-xl">
            {links.map(([id, text]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="label block px-5 py-3 text-ivory">
                {text}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
