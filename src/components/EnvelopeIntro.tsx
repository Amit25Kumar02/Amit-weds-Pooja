"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { useWedding } from "./WeddingProvider";
import {
  GaneshMotif,
  MandalaMotif,
  PhulkariDivider,
} from "./svg/HaryanviMotifs";

export function EnvelopeIntro() {
  const { envelopeOpened, openEnvelope, t } = useWedding();
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      openEnvelope();
    }, 1350);
  };

  return (
    <AnimatePresence>
      {!envelopeOpened && (
        <motion.section
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-primary-dark px-4 text-surface"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, var(--theme-primary-light) 0%, var(--theme-primary) 45%, #2b040d 100%)",
          }}
          aria-label="Wedding Invitation Envelope"
        >
          {/* Subtle Warm Gold Glow Behind Envelope */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl sm:h-[480px] sm:w-[480px]"
            style={{ background: "var(--theme-accent)" }}
            aria-hidden="true"
          />

          {/* Ambient Rotating Mandala */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.12]">
            <MandalaMotif className="h-[520px] w-[520px] animate-spin-slow sm:h-[680px] sm:w-[680px]" />
          </div>

          {/* Skip button */}
          <button
            type="button"
            onClick={() => openEnvelope()}
            className="absolute bottom-6 right-6 z-30 rounded-full border border-accent/60 bg-primary-dark/60 px-4 py-1.5 text-xs font-medium text-accent-light backdrop-blur-md transition hover:bg-accent hover:text-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {t.envelope.skip} →
          </button>

          <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-2 font-hindi text-sm tracking-[0.22em] text-accent-light"
            >
              {t.hero.ganeshayNamah}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mb-1.5 font-serif text-2xl font-semibold tracking-wide text-surface sm:text-4xl"
            >
              {t.envelope.greeting}
            </motion.h1>

            <p className="mb-10 text-xs tracking-wide text-accent-light/90 sm:mb-12 sm:text-sm">
              {t.envelope.subtitle}
            </p>

            {/* Interactive Royal 3:2 Shagun Envelope */}
            <button
              type="button"
              onClick={handleOpen}
              aria-label={t.envelope.tapToOpen}
              className="group relative flex flex-col items-center focus:outline-none"
              style={{ perspective: "1400px" }}
            >
              <motion.div
                animate={
                  opening
                    ? { y: 36 }
                    : { y: 0 }
                }
                whileHover={!opening ? { y: -5, scale: 1.015 } : undefined}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-[220px] w-[330px] sm:h-[280px] sm:w-[420px]"
              >
                {/* Ground Shadow */}
                <div
                  className="pointer-events-none absolute -bottom-5 left-6 right-6 h-8 rounded-full bg-black/55 blur-xl transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                />

                {/* Envelope Back Lining (visible once top flap opens) */}
                <div className="absolute inset-0 overflow-hidden rounded-xl border-2 border-accent bg-[#3f0714] shadow-2xl">
                  {/* Subtle Gold Inner Lining Pattern */}
                  <div
                    className="h-full w-full opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(var(--theme-accent-light) 1px, transparent 1px)",
                      backgroundSize: "14px 14px",
                    }}
                  />
                </div>

                {/* Inner Royal Invitation Card (tucked inside pocket, slides out on open) */}
                <motion.div
                  initial={{ y: 12, scale: 0.94, opacity: 0 }}
                  animate={
                    opening
                      ? { y: -128, scale: 1.03, opacity: 1 }
                      : { y: 12, scale: 0.94, opacity: 0 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: opening ? 0.38 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-x-4 top-3 bottom-4 z-10 flex flex-col items-center justify-center rounded-lg border-2 border-accent bg-surface p-3 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:inset-x-5 sm:p-4"
                >
                  <div className="flex h-full w-full flex-col items-center justify-center rounded border border-accent/50 bg-surface-alt/70 px-3 py-2">
                    <GaneshMotif className="mb-1 h-11 w-11 sm:h-14 sm:w-14" />
                    <p className="px-2 py-1 font-serif text-2xl font-bold italic leading-relaxed text-primary sm:text-3xl">
                      {weddingConfig.groomName} &amp; {weddingConfig.brideName}
                    </p>
                    <PhulkariDivider className="mt-1.5 h-4 w-36 sm:w-44" />
                  </div>
                </motion.div>

                {/* Front Envelope Pocket (Exact 420x280 3:2 SVG, zero distortion) */}
                <svg
                  viewBox="0 0 420 280"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="pocketLeft" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#8b0d2c" />
                      <stop offset="100%" stopColor="#580317" />
                    </linearGradient>
                    <linearGradient id="pocketRight" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b0d2c" />
                      <stop offset="100%" stopColor="#580317" />
                    </linearGradient>
                    <linearGradient id="pocketBottom" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9e1435" />
                      <stop offset="28%" stopColor="#7a0924" />
                      <stop offset="100%" stopColor="#4c0213" />
                    </linearGradient>
                    <linearGradient id="goldFoil" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FDE68A" />
                      <stop offset="50%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#B45309" />
                    </linearGradient>
                  </defs>

                  {/* Left Triangle Fold */}
                  <polygon
                    points="0,0 210,148 0,280"
                    fill="url(#pocketLeft)"
                  />
                  {/* Right Triangle Fold */}
                  <polygon
                    points="420,0 210,148 420,280"
                    fill="url(#pocketRight)"
                  />
                  {/* Bottom Triangle Fold */}
                  <polygon
                    points="0,280 210,136 420,280"
                    fill="url(#pocketBottom)"
                  />

                  {/* Subtle Fold Seam Shadows & Gold Zari Piping */}
                  <line
                    x1="0"
                    y1="280"
                    x2="210"
                    y2="136"
                    stroke="url(#goldFoil)"
                    strokeWidth="1.5"
                    strokeOpacity="0.85"
                  />
                  <line
                    x1="420"
                    y1="280"
                    x2="210"
                    y2="136"
                    stroke="url(#goldFoil)"
                    strokeWidth="1.5"
                    strokeOpacity="0.85"
                  />

                  {/* Outer Metallic Gold Double Frame */}
                  <rect
                    x="1.5"
                    y="1.5"
                    width="417"
                    height="277"
                    rx="11"
                    fill="none"
                    stroke="url(#goldFoil)"
                    strokeWidth="3"
                  />
                  <rect
                    x="7"
                    y="7"
                    width="406"
                    height="266"
                    rx="8"
                    fill="none"
                    stroke="#FDE68A"
                    strokeWidth="0.75"
                    strokeOpacity="0.45"
                  />

                  {/* Bottom Corner Paisley / Filigree Accents */}
                  <path
                    d="M 16 244 L 16 264 L 36 264 M 404 244 L 404 264 L 384 264"
                    fill="none"
                    stroke="#FDE68A"
                    strokeWidth="1.6"
                    strokeOpacity="0.8"
                  />
                </svg>

                {/* Top Triangular Flap (3D Hinged at Top, Tip at y=152/280 = 54.3%) */}
                <motion.div
                  animate={
                    opening
                      ? { rotateX: 180, zIndex: 5 }
                      : { rotateX: 0, zIndex: 30 }
                  }
                  transition={{ duration: 0.58, ease: [0.4, 0, 0.2, 1] }}
                  style={{
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-0 z-30 h-full w-full"
                >
                  <svg
                    viewBox="0 0 420 280"
                    className="h-full w-full drop-shadow-[0_10px_16px_rgba(0,0,0,0.5)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#63041b" />
                        <stop offset="65%" stopColor="#8e102e" />
                        <stop offset="100%" stopColor="#a61c3d" />
                      </linearGradient>
                    </defs>
                    {/* Flap Body */}
                    <path
                      d="M 4 2 L 416 2 L 222 146 Q 210 155 198 146 Z"
                      fill="url(#flapGrad)"
                      stroke="url(#goldFoil)"
                      strokeWidth="2.4"
                    />
                    {/* Inner Delicate Gold V-Border */}
                    <path
                      d="M 24 11 L 396 11 L 217 137 Q 210 142 203 137 Z"
                      fill="none"
                      stroke="#FDE68A"
                      strokeWidth="1"
                      strokeOpacity="0.65"
                    />
                    {/* Subtle Royal Ornament on Flap */}
                    <circle
                      cx="210"
                      cy="56"
                      r="14"
                      fill="none"
                      stroke="#FDE68A"
                      strokeWidth="0.9"
                      strokeOpacity="0.4"
                    />
                    <polygon
                      points="210,45 221,56 210,67 199,56"
                      fill="none"
                      stroke="#FDE68A"
                      strokeWidth="0.9"
                      strokeOpacity="0.55"
                    />
                  </svg>
                </motion.div>

                {/* Embossed Gold Wax Seal Centered Precisely Over Flap Tip (50%, 54%) */}
                <div className="pointer-events-none absolute left-1/2 top-[54%] z-40 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={
                      opening
                        ? { scale: 1.35, opacity: 0, y: -12 }
                        : { scale: [1, 1.05, 1] }
                    }
                    transition={
                      opening
                        ? { duration: 0.3 }
                        : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="relative flex h-[74px] w-[74px] items-center justify-center sm:h-[86px] sm:w-[86px]"
                  >
                    <svg
                      viewBox="0 0 100 100"
                      className="h-full w-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient id="waxGoldSeal" cx="35%" cy="30%" r="72%">
                          <stop offset="0%" stopColor="#FEF08A" />
                          <stop offset="42%" stopColor="#D4AF37" />
                          <stop offset="85%" stopColor="#92400E" />
                          <stop offset="100%" stopColor="#78350F" />
                        </radialGradient>
                      </defs>
                      {/* Organic Scalloped Wax Edge */}
                      <path
                        d="M50 4 C58 4, 64 9, 71 11 C79 13, 86 19, 89 27 C92 34, 96 42, 95 50 C94 58, 91 66, 87 73 C83 80, 76 87, 68 90 C61 93, 55 96, 47 95 C39 94, 31 92, 24 87 C17 82, 11 75, 8 67 C5 59, 4 51, 6 42 C8 34, 10 25, 16 18 C22 12, 31 9, 39 6 C43 5, 47 4, 50 4 Z"
                        fill="url(#waxGoldSeal)"
                        stroke="#FEF3C7"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="34"
                        fill="none"
                        stroke="#78350F"
                        strokeWidth="2"
                        strokeOpacity="0.6"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="29"
                        fill="none"
                        stroke="#FEF3C7"
                        strokeWidth="1"
                        strokeDasharray="2.5 2.5"
                        strokeOpacity="0.75"
                      />
                    </svg>
                    <span className="absolute px-2 text-center font-display text-[10px] font-bold uppercase tracking-wider leading-tight text-amber-950 sm:text-[11px]">
                      {t.envelope.sealText}
                    </span>
                  </motion.div>
                </div>
              </motion.div>

              {/* CTA Pill */}
              <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent bg-primary-dark/65 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-light shadow-lg backdrop-blur-sm transition group-hover:bg-accent group-hover:text-primary-dark">
                {t.envelope.tapToOpen}
              </span>
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
