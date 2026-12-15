"use client";

import { motion } from "framer-motion";
import { wedding } from "@/config/wedding";

const ease = [0.76, 0, 0.24, 1] as const;

/** Two sage "doors" that part when the guest taps. */
export default function OpeningScreen({ onOpen }: { onOpen: () => void }) {
  const { first, second } = wedding.monogram;

  return (
    <motion.div
      className="fixed inset-y-0 left-1/2 z-40 w-full max-w-[430px] overflow-hidden"
      style={{ x: "-50%" }}
      exit="open"
    >
      {(["left", "right"] as const).map((side) => (
        <motion.div
          key={side}
          aria-hidden
          className={`absolute inset-y-0 w-1/2 bg-sage-dark ${side === "left" ? "left-0 border-r" : "right-0 border-l"} border-gold/60`}
          variants={{ open: { x: side === "left" ? "-101%" : "101%", transition: { duration: 1.3, delay: 0.35, ease } } }}
        />
      ))}

      <motion.div
        className="relative flex h-full flex-col items-center justify-center gap-10 px-8 text-center text-ivory"
        variants={{ open: { opacity: 0, scale: 1.12, transition: { duration: 0.5 } } }}
      >
        <p className="label bg-sage-dark px-3 py-1 !text-gold">Wedding Invitation</p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1 }}
          className="relative flex h-72 w-52 items-center justify-center rounded-t-full border border-gold bg-sage-dark"
        >
          <div className="absolute inset-2 rounded-t-full border border-gold/50" />
          <p className="font-script text-6xl text-gold" aria-label={`${first} and ${second}`}>
            {first}
            <span className="mx-1 font-serif text-3xl">&amp;</span>
            {second}
          </p>
        </motion.div>

        <button type="button" onClick={onOpen} className="btn border-gold bg-gold px-9 text-lg text-ink">
          Tap to Open
        </button>
      </motion.div>
    </motion.div>
  );
}
