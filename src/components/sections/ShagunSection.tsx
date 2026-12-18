"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { useWedding } from "../WeddingProvider";
import {
  KrishnaArjunChariot,
  PhulkariDivider,
  SanjhiMotif,
} from "../svg/HaryanviMotifs";

export function ShagunSection() {
  const { t, lang } = useWedding();

  return (
    <section
      id="shagun"
      className="relative overflow-hidden bg-surface-alt/70 py-14 px-4 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl"
      >
        <div className="phulkari-frame rounded-3xl bg-surface p-6 text-center sm:p-10">
          <motion.div
            whileInView={{ rotate: [0, 45, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="mx-auto mb-3 flex justify-center"
          >
            <SanjhiMotif className="h-12 w-12" />
          </motion.div>

          <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">
            {t.shagun.sectionTitle}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">{t.shagun.sectionSubtitle}</p>

          <PhulkariDivider className="mx-auto my-5 h-7 w-56" />

          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-4"
          >
            <p className="whitespace-pre-line font-hindi text-xl font-semibold leading-relaxed text-primary sm:text-2xl">
              {weddingConfig.shlok.sanskrit}
            </p>
            <p className="whitespace-pre-line font-serif text-sm italic text-ink-muted sm:text-base">
              {weddingConfig.shlok.transliteration}
            </p>
            <p className="mx-auto max-w-xl font-serif text-base font-medium text-ink sm:text-lg">
              &ldquo;{weddingConfig.shlok.meaning[lang]}&rdquo;
            </p>
          </motion.blockquote>

          {/* Kurukshetra Krishna-Arjun Chariot Motif */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center"
          >
            <KrishnaArjunChariot className="h-36 w-full max-w-sm sm:h-44 sm:max-w-md" />
            <p className="mt-2 text-xs font-medium tracking-wide text-ink-muted">
              {t.shagun.chariotCaption}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
