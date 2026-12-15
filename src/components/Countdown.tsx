"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import Heading from "./Heading";
import { Reveal } from "./motion";

export default function Countdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(wedding.countdownTo).getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const s = Math.floor((left ?? 0) / 1000);
  const units = [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor(s / 3600) % 24],
    ["Minutes", Math.floor(s / 60) % 60],
    ["Seconds", s % 60],
  ] as const;

  return (
    <section id="countdown" className="tile bg-cocoa px-6 py-20 text-center text-ivory">
      <Heading kicker="Counting down" title="Until the Nikkah" />
      <Reveal>
        {left === 0 ? (
          <p className="mt-4 font-script text-5xl text-gold">Alhamdulillah, the day is here</p>
        ) : (
          <div role="timer" className="mt-4 grid grid-cols-4 gap-3">
            {units.map(([label, value]) => (
              <div key={label}>
                <p className="flex aspect-square items-center justify-center border border-gold/60 text-2xl lining-nums tabular-nums">
                  {left === null ? "--" : String(value).padStart(2, "0")}
                </p>
                <p className="label mt-3 !text-[0.55rem] !tracking-[0.18em] text-ivory/80">{label}</p>
              </div>
            ))}
          </div>
        )}
        <p className="mt-8 text-lg italic text-ivory/85">In sha Allah</p>
      </Reveal>
    </section>
  );
}
