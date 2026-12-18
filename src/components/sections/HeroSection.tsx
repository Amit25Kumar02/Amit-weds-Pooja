"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, CalendarHeart } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { formatDateReadable, getCountdownTargetDate } from "@/lib/utils";
import { useWedding } from "../WeddingProvider";
import {
  GaneshMotif,
  MandalaMotif,
  MarigoldToran,
  PaisleyKairi,
  PhulkariDivider,
  SafaPagriMotif,
} from "../svg/HaryanviMotifs";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function calcTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

export function HeroSection() {
  const { t, lang } = useWedding();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mandalaY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const mandalaScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const targetMs = useMemo(
    () => getCountdownTargetDate(weddingConfig)?.getTime() ?? null,
    []
  );
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    if (targetMs === null) {
      setTimeLeft(null);
      return;
    }
    setTimeLeft(calcTimeLeft(targetMs));
    const id = setInterval(() => {
      setTimeLeft(calcTimeLeft(targetMs));
    }, 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  const readableDate = formatDateReadable(weddingConfig.weddingDate, lang);

  return (
    <section
      ref={sectionRef}
      className="royal-pattern-bg relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-surface pb-10 pt-4 text-center"
    >
      {/* Top Marigold Toran */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-5xl px-2"
      >
        <MarigoldToran className="h-9 w-full sm:h-12" />
      </motion.div>

      {/* Corner Floating Paisleys */}
      <motion.div
        animate={{ rotate: [0, 4, 0], y: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-4 top-20 hidden opacity-35 md:block"
      >
        <PaisleyKairi className="h-16 w-16" />
      </motion.div>
      <motion.div
        animate={{ rotate: [0, -4, 0], y: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute right-4 top-20 hidden opacity-35 md:block"
      >
        <PaisleyKairi className="h-16 w-16 -scale-x-100" />
      </motion.div>

      {/* Parallax Rotating Ambient Mandala */}
      <motion.div
        style={{ y: mandalaY, scale: mandalaScale }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.08]"
      >
        <MandalaMotif className="h-[540px] w-[540px] animate-spin-slow sm:h-[700px] sm:w-[700px]" />
      </motion.div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-6">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-hindi text-sm font-medium tracking-widest text-primary sm:text-base"
        >
          {t.hero.ganeshayNamah}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="my-3 flex items-center gap-4"
        >
          <SafaPagriMotif className="hidden h-10 w-10 sm:block" />
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <GaneshMotif className="h-24 w-24 drop-shadow-md sm:h-28 sm:w-28" />
          </motion.div>
          <SafaPagriMotif className="hidden h-10 w-10 -scale-x-100 sm:block" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/70 bg-surface-alt px-5 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-primary shadow-sm"
        >
          {t.hero.ramRam}
        </motion.span>

        {/* Couple Names */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="gold-shimmer-text px-4 py-1.5 font-serif text-4xl font-bold italic tracking-wide leading-[1.35] sm:text-6xl"
        >
          {weddingConfig.groomName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="my-1 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-accent sm:w-20" />
          <span className="font-display text-base font-semibold uppercase tracking-widest text-primary sm:text-lg">
            {t.hero.weds}
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-accent sm:w-20" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          className="gold-shimmer-text px-4 py-1.5 font-serif text-4xl font-bold italic tracking-wide leading-[1.35] sm:text-6xl"
        >
          {weddingConfig.brideName}
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.52 }}
          className="my-5"
        >
          <PhulkariDivider className="h-7 w-64 sm:w-80" />
        </motion.div>

        {/* Greeting Line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.58 }}
          className="max-w-xl font-serif text-lg font-medium text-ink sm:text-2xl"
        >
          {t.hero.invitationLine}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.65 }}
          className="mt-1.5 max-w-lg text-sm italic text-ink-muted sm:text-base"
        >
          {t.hero.haryanviBlessing}
        </motion.p>

        {/* Wedding Date Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.72 }}
          whileHover={{ scale: 1.03 }}
          className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-accent bg-surface-alt/95 px-6 py-2.5 shadow-md"
        >
          <CalendarHeart className="h-5 w-5 text-primary" />
          <span className="font-serif text-base font-semibold text-primary sm:text-lg">
            {readableDate ?? t.hero.datePlaceholder}
          </span>
        </motion.div>

        {/* Countdown or Graceful Animated Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-7 w-full max-w-lg"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            {t.hero.countdownTitle}
          </p>

          {targetMs === null ? (
            <motion.div
              animate={{ opacity: [0.82, 1, 0.82] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-accent bg-surface-alt/80 px-6 py-5 shadow-inner"
            >
              <CalendarHeart className="mb-2 h-6 w-6 text-accent" />
              <p className="font-serif text-lg font-semibold text-primary">
                {t.hero.datePlaceholder}
              </p>
            </motion.div>
          ) : timeLeft?.expired ? (
            <div className="rounded-2xl border border-accent bg-primary px-6 py-4 text-surface shadow-lg">
              <p className="font-serif text-xl font-semibold">
                {t.hero.celebrationBegun}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
              {[
                {
                  val: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--",
                  label: t.hero.days,
                },
                {
                  val: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
                  label: t.hero.hours,
                },
                {
                  val: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
                  label: t.hero.minutes,
                },
                {
                  val: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
                  label: t.hero.seconds,
                },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -3, scale: 1.03 }}
                  className="royal-card flex flex-col items-center rounded-2xl bg-gradient-to-b from-surface-alt to-surface p-3"
                >
                  <motion.span
                    key={item.val}
                    initial={{ rotateX: -25, opacity: 0.65, y: -3 }}
                    animate={{ rotateX: 0, opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="font-display text-2xl font-bold text-primary sm:text-4xl"
                  >
                    {item.val}
                  </motion.span>
                  <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-ink-muted sm:text-xs">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#shagun"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 mt-4 flex flex-col items-center gap-1 text-xs font-medium uppercase tracking-widest text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span>{t.hero.scrollDown}</span>
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
