"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircleHeart } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { useWedding } from "../WeddingProvider";
import { PhulkariDivider, ShehnaiMotif } from "../svg/HaryanviMotifs";

export function ConfirmSection() {
  const { t } = useWedding();
  const num = weddingConfig.whatsappConfirmNumber?.replace(/\D/g, "");

  if (!num) return null;

  const waUrl = `https://wa.me/${num}?text=${encodeURIComponent(
    t.confirm.whatsappMessage
  )}`;

  return (
    <section id="confirm" className="bg-surface py-14 px-4 sm:py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-2xl"
      >
        <div className="phulkari-frame rounded-3xl bg-gradient-to-b from-surface-alt to-surface p-5 text-center shadow-xl sm:p-12">
          <ShehnaiMotif className="mx-auto mb-3 h-12 w-12" />
          <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">
            {t.confirm.sectionTitle}
          </h2>
          <p className="mt-1 font-serif text-lg font-medium text-ink">
            {t.confirm.sectionSubtitle}
          </p>
          <PhulkariDivider className="mx-auto my-4 h-6 w-48" />
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.confirm.description}
          </p>

          <motion.a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="mt-7 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-emerald-700 px-5 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:px-7 sm:py-3.5 sm:text-sm"
          >
            <MessageCircleHeart className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            <span>{t.confirm.buttonLabel}</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
