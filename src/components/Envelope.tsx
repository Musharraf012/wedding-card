"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { wedding } from "@/config/wedding";
import { formatDate } from "@/lib/event";
import { useCalm } from "./motion";

const ease = [0.65, 0, 0.35, 1] as const;

/** The two halves of the wax seal share one jagged break line. */
const halves = [
  { id: "l", clip: "M0 0H52L44 30L56 47L43 66L50 100H0Z", x: -16, rotate: -12 },
  { id: "r", clip: "M100 0H52L44 30L56 47L43 66L50 100H100Z", x: 16, rotate: 12 },
];

const heart = "M50 72C38 63 24 53 24 41C24 33 30 28 37 28C43 28 48 31 50 37C52 31 57 28 63 28C70 28 76 33 76 41C76 53 62 63 50 72Z";

function Seal({ broken }: { broken: boolean }) {
  return (
    <svg viewBox="-20 -10 140 120" className="h-24 w-28 overflow-visible drop-shadow-[0_6px_6px_rgba(0,0,0,0.45)]" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="35%" cy="30%" r="80%">
          <stop stopColor="#d0a056" />
          <stop offset="1" stopColor="#7e5520" />
        </radialGradient>
        {halves.map((h) => (
          <clipPath key={h.id} id={`seal-${h.id}`}>
            <path d={h.clip} />
          </clipPath>
        ))}
      </defs>
      {halves.map((h) => (
        <motion.g key={h.id} animate={broken ? { x: h.x, y: 8, rotate: h.rotate, opacity: 0 } : {}}
          transition={{ duration: 0.5, ease, opacity: { delay: 0.45, duration: 0.4 } }}>
          <g clipPath={`url(#seal-${h.id})`}>
            <path d="M50 3C66 1 74 9 84 17S99 36 97 51S91 77 80 86S60 99 47 97S22 92 13 81S2 62 4 47S10 22 22 13S37 4 50 3Z" fill="url(#wax)" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#e2b976" strokeWidth="1.2" opacity=".35" />
            {/* pressed heart: a highlight below, the shadowed hollow on top */}
            <path d={heart} transform="translate(0 1.8)" fill="#e0b56e" opacity=".8" />
            <path d={heart} fill="#8a5f22" />
          </g>
        </motion.g>
      ))}
    </svg>
  );
}

export default function Envelope({ onTap, onDone }: { onTap: () => void; onDone: () => void }) {
  const [opening, setOpening] = useState(false);
  const calm = useCalm();
  const { first, second } = wedding.monogram;

  const open = () => {
    if (opening) return;
    setOpening(true);
    onTap();
    if (calm) onDone();
  };

  return (
    <motion.div
      className="fixed inset-y-0 left-1/2 z-40 w-full max-w-[430px] overflow-hidden bg-olive"
      style={{ x: "-50%" }}
      exit={{ opacity: 0, transition: { duration: 1.1 } }}
    >
      {/* the card inside */}
      <div aria-hidden className="absolute inset-x-[9%] top-3 h-[41%] bg-ivory p-1.5 [clip-path:polygon(0_0,100%_0,100%_74%,50%_100%,0_74%)]">
        <div className="relative h-full w-full overflow-hidden [clip-path:polygon(0_0,100%_0,100%_74%,50%_100%,0_74%)]">
          <Image src={wedding.assets.hero} fill alt="" unoptimized preload className="object-cover object-top" />
        </div>
      </div>

      {/* envelope front, with a V-shaped mouth */}
      <div aria-hidden className="absolute inset-0 drop-shadow-[0_-4px_10px_rgba(0,0,0,0.4)]">
        <div className="grain h-full w-full bg-[#56613d] [clip-path:polygon(0_22%,50%_44%,100%_22%,100%_100%,0_100%)]" />
      </div>

      {/* flap */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[44%] drop-shadow-[0_10px_10px_rgba(0,0,0,0.45)]"
        animate={opening ? { y: "-105%" } : { y: 0 }}
        transition={{ delay: 0.6, duration: 0.9, ease }}
      >
        <div className="grain h-full w-full bg-[#626e45] [clip-path:polygon(0_0,100%_0,100%_55%,50%_100%,0_55%)]" />
      </motion.div>

      <motion.p className="label absolute inset-x-0 top-[17%] text-center text-ivory/90" animate={{ opacity: opening ? 0 : 1 }}>
        Wedding Invitation
      </motion.p>

      <div className="pointer-events-none absolute inset-x-0 top-[44%] flex -translate-y-1/2 justify-center">
        <Seal broken={opening} />
      </div>

      <div className="absolute inset-x-0 top-[55%] flex flex-col items-center text-ivory">
        {/* interlocked initials: a tall serif letter with a script letter woven over it */}
        <p aria-label={`${first} and ${second}`} className="relative h-32 w-40 leading-none">
          <span className="absolute top-10 left-1/2 -translate-x-[8%] font-serif text-[6rem] font-medium">{second}</span>
          <span className="absolute -top-1 left-1/2 -translate-x-[82%] font-script text-[7.5rem] [text-shadow:2px_0_0_#56613d,-2px_0_0_#56613d]">{first}</span>
        </p>
        <span className="mt-2 h-px w-10 bg-gold" />
        <p className="label mt-4">{formatDate(wedding.countdownTo).replace(/^\w+,? /, "")}</p>
      </div>

      <button type="button" onClick={open} className="absolute inset-0 flex cursor-pointer items-end justify-center pb-[9vh]">
        <motion.span className="label text-ivory" animate={opening ? { opacity: 0 } : { opacity: [1, 0.45, 1] }}
          transition={opening ? { duration: 0.2 } : { duration: 2.4, repeat: Infinity }}>
          Tap to Open
        </motion.span>
      </button>

      {/* wash to ivory, then reveal the page */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-ivory" initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 1 : 0 }} transition={{ delay: opening ? 2 : 0, duration: 0.7 }}
        onAnimationComplete={() => opening && onDone()} />
    </motion.div>
  );
}
