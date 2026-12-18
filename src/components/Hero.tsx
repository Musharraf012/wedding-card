"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import Image from "next/image";
import { wedding } from "@/config/wedding";
import { formatDate } from "@/lib/event";
import { useCalm } from "./motion";

const list: Variants = { show: { transition: { delayChildren: 0.8, staggerChildren: 0.45 } } };
const item: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 1 } } };

export default function Hero({ opened }: { opened: boolean }) {
  const calm = useCalm();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 110]);

  return (
    <section id="home" className="relative flex h-svh min-h-[36rem] flex-col items-center justify-center overflow-hidden px-12 text-center">
      <motion.div aria-hidden className="absolute inset-0" style={{ y: calm ? 0 : y }}>
        <Image src={wedding.assets.hero} fill alt="" unoptimized loading="eager" className="object-cover object-top" />
      </motion.div>

      <motion.div variants={list} initial="hidden" animate={opened ? "show" : "hidden"} className="relative flex flex-col items-center">
        <motion.p variants={item} lang="ar" dir="rtl" className="font-arabic text-2xl leading-loose text-sage">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </motion.p>
        <motion.div variants={item}>
          <Image src={wedding.assets.divider} width={600} height={60} alt="" unoptimized className="my-2 h-auto w-40" />
        </motion.div>
        <h1 className="flex flex-col items-center font-script text-sage">
          <motion.span variants={item} className="px-3 text-[4.2rem] leading-[1.1]">{wedding.groom}</motion.span>
          <motion.span variants={item} className="label text-gold-dark">and</motion.span>
          <motion.span variants={item} className="px-3 text-[4.2rem] leading-[1.1]">{wedding.bride}</motion.span>
        </h1>
        <motion.div variants={item}>
          <Image src={wedding.assets.divider} width={600} height={60} alt="" unoptimized className="mt-3 h-auto w-40" />
        </motion.div>
        <motion.p variants={item} className="label mt-8 !tracking-[0.22em] text-ink">
          {formatDate(wedding.countdownTo).replace(/^\w+,? /, "")}
        </motion.p>
      </motion.div>

      <motion.a href="#verse" initial={{ opacity: 0 }} animate={{ opacity: opened ? 1 : 0 }} transition={{ delay: 0.6, duration: 0.8 }}
        className="label absolute bottom-5 flex flex-col items-center rounded-full border border-gold bg-ivory/90 px-6 py-2 font-medium text-ink">
        Scroll
        <motion.span aria-hidden animate={calm ? {} : { y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>⌄</motion.span>
      </motion.a>
    </section>
  );
}
