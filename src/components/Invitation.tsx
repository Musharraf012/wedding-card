"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import Countdown from "./Countdown";
import Details from "./Details";
import Envelope from "./Envelope";
import Heading, { Divider } from "./Heading";
import Hero from "./Hero";
import Menu from "./Menu";
import MusicButton from "./MusicButton";
import Petals from "./Petals";
import { Reveal, useCalm } from "./motion";

export default function Invitation() {
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const calm = useCalm();

  // Stay at the top and lock scrolling until the invitation is opened.
  useEffect(() => {
    if (opened) return;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [opened]);

  // Don't keep playing when the guest switches to another app.
  useEffect(() => {
    if (!opened) return;
    const onVisibility = () => {
      if (document.hidden) audio.current?.pause();
      else if (!muted) audio.current?.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [opened, muted]);

  // play() must be called directly inside the tap, or mobile browsers block it.
  const play = () => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.5;
    el.play().then(() => setMuted(false)).catch(() => setMuted(true));
  };

  const [tapped, setTapped] = useState(false);
  const start = () => {
    play();
    setTapped(true);
  };

  const toggle = () => {
    if (muted) return play();
    audio.current?.pause();
    setMuted(true);
  };

  const couple = [
    [wedding.bride, wedding.brideParents],
    [wedding.groom, wedding.groomParents],
  ];
  const dots = new Intl.DateTimeFormat("en-GB", { timeZone: wedding.timeZone }).format(new Date(wedding.countdownTo)).replaceAll("/", " · ");

  return (
    <MotionConfig reducedMotion="user">
      {opened && !calm && <ReactLenis root options={{ lerp: 0.09, anchors: true }} />}
      <audio ref={audio} src={wedding.assets.music} loop preload="auto" />

      <AnimatePresence>{!opened && <Envelope onTap={start} onDone={() => setOpened(true)} />}</AnimatePresence>
      {opened && <Petals />}
      {opened && <Menu />}
      {tapped && <MusicButton muted={muted} onToggle={toggle} />}

      <main inert={!opened} className="relative mx-auto max-w-[430px] overflow-hidden bg-olive shadow-2xl">
        <Hero opened={opened} />

        <section id="verse" className="grain bg-olive-deep px-8 py-24 text-center text-ivory">
          <Reveal>
            <p lang="ar" dir="rtl" className="font-arabic text-2xl leading-loose text-gold">{wedding.verse.arabic}</p>
            <Divider />
            <p className="text-lg italic text-ivory/85">&ldquo;{wedding.verse.translation}&rdquo;</p>
            <p className="label mt-4 !text-[0.58rem] text-ivory/70">{wedding.verse.source}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-9 text-xl text-balance">{wedding.verse.line}</p>
          </Reveal>
        </section>

        <section id="day" className="grain bg-olive-deep px-7 pt-4 pb-24 text-center text-ivory">
          <Heading kicker="We invite you" title="Our Special Day" />
          <Reveal>
            <p className="text-xl font-semibold tracking-wider text-blush uppercase">{wedding.family.name}</p>
            <p className="mt-2 text-lg text-balance">{wedding.family.message}</p>
          </Reveal>
          {couple.map(([name, parents], i) => (
            <Reveal key={name}>
              {i === 1 && <p className="label mt-6 text-ivory/70">and</p>}
              <p className="mt-6 font-script text-6xl text-gold">{name}</p>
              <p className="label mt-1 !text-[0.56rem] !tracking-[0.16em] text-ivory/80">{parents}</p>
            </Reveal>
          ))}
        </section>

        <Details />
        <Countdown />

        <section id="love" className="grain bg-olive px-8 py-20 text-center text-ivory">
          <Heading kicker="Sharing the happiness" title="We would be honoured by your presence" />
          <Reveal>
            <p className="text-lg italic text-balance text-ivory/85">{wedding.welcome}</p>
            <p className="label mt-8 text-ivory/80">With best compliments</p>
            <p className="mt-2 font-script text-[2.6rem] text-gold">{wedding.family.name}</p>
          </Reveal>
        </section>

        <footer className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-8 py-24 text-center text-ivory">
          <Image src={wedding.assets.backdrop} fill alt="" unoptimized loading="lazy" className="object-cover" />
          <div className="relative">
            <Reveal>
              <p className="font-script text-[3.2rem] leading-tight">
                <span className="whitespace-nowrap">{wedding.bride}</span> <span className="text-3xl">&amp;</span> <span className="whitespace-nowrap">{wedding.groom}</span>
              </p>
              <Divider />
              <p className="text-xl tracking-[0.3em]">{dots}</p>
              <p className="mt-5 font-script text-[1.9rem] leading-snug text-balance text-[#e4dfae]">{wedding.closing.headline}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <p lang="ar" dir="rtl" className="mt-10 font-arabic text-xl leading-[2.3] text-balance">{wedding.closing.arabic}</p>
              <p className="mt-2 text-base italic text-ivory/85">{wedding.closing.translation}</p>
              <p className="mt-8 text-lg italic text-balance">{wedding.closing.note}</p>
            </Reveal>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
