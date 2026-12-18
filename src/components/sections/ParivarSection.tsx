"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { FamilySideConfig, weddingConfig } from "@/config/wedding";
import { useWedding } from "../WeddingProvider";
import {
  KalashMotif,
  PaisleyKairi,
  PhulkariDivider,
} from "../svg/HaryanviMotifs";

function FamilyCard({
  side,
  title,
  badge,
  isVar,
}: {
  side: FamilySideConfig;
  title: string;
  badge: string;
  isVar: boolean;
}) {
  const { t } = useWedding();

  const rows: { label: string; value?: string | null }[] = [
    { label: t.parivar.parents, value: [side.father, side.mother].filter(Boolean).join(" & ") },
    { label: t.parivar.dadaDadi, value: side.dadaDadi },
    { label: t.parivar.nanaNani, value: side.nanaNani },
    { label: t.parivar.tauTayi, value: side.tauTayi },
    { label: t.parivar.chachaChachi, value: side.chachaChachi },
    { label: t.parivar.mamaMami, value: side.mamaMami },
    { label: t.parivar.fufaBua, value: side.fufaBua },
    { label: t.parivar.jijaJiji, value: side.jijaJiji },
    { label: t.parivar.siblings, value: side.siblings },
  ].filter((r) => Boolean(r.value && r.value.trim()));

  return (
    <motion.article
      initial={{ opacity: 0, x: isVar ? -24 : 24, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="phulkari-frame relative flex flex-col rounded-3xl bg-surface p-6 transition-shadow duration-300 hover:shadow-2xl sm:p-8"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <span
            className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
              isVar
                ? "bg-primary text-surface"
                : "border border-accent bg-surface-alt text-primary"
            }`}
          >
            {badge}
          </span>
          <h3 className="mt-2 font-display text-xl font-bold text-primary sm:text-2xl">
            {title}
          </h3>
          <p className="font-serif text-lg font-semibold text-ink">
            {side.familyName}
          </p>
        </div>
        <PaisleyKairi className="h-11 w-11 shrink-0" />
      </div>

      {/* Optional Gotra & Gaon */}
      {(side.gotra || side.gaon) && (
        <div className="mb-5 flex flex-wrap gap-2">
          {side.gotra && (
            <span className="rounded-lg border border-accent/50 bg-surface-alt px-3 py-1 text-xs font-medium text-ink">
              <strong className="text-primary">{t.parivar.gotraLabel}:</strong>{" "}
              {side.gotra}
            </span>
          )}
          {side.gaon && (
            <span className="rounded-lg border border-accent/50 bg-surface-alt px-3 py-1 text-xs font-medium text-ink">
              <strong className="text-primary">{t.parivar.gaonLabel}:</strong>{" "}
              {side.gaon}
            </span>
          )}
        </div>
      )}

      {/* Family Relations List */}
      <dl className="divide-y divide-accent/25 text-sm">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4"
          >
            <dt className="shrink-0 font-semibold text-primary">{row.label}</dt>
            <dd className="text-ink sm:text-right">{row.value}</dd>
          </div>
        ))}
      </dl>
    </motion.article>
  );
}

export function ParivarSection() {
  const { t, lang } = useWedding();
  const littleStars = weddingConfig.littleStars;

  return (
    <section id="parivar" className="bg-surface py-14 px-4 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <KalashMotif className="mx-auto mb-2 h-12 w-12" />
          <h2 className="font-display text-2xl font-bold text-primary sm:text-4xl">
            {t.parivar.sectionTitle}
          </h2>
          <p className="mt-1.5 font-serif text-base text-ink-muted sm:text-lg">
            {t.parivar.sectionSubtitle}
          </p>
          <PhulkariDivider className="mx-auto mt-4 h-7 w-56" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <FamilyCard
            side={weddingConfig.varPaksh}
            title={t.parivar.varPakshTitle}
            badge={t.parivar.varPakshBadge}
            isVar={true}
          />
          <FamilyCard
            side={weddingConfig.vadhuPaksh}
            title={t.parivar.vadhuPakshTitle}
            badge={t.parivar.vadhuPakshBadge}
            isVar={false}
          />
        </div>

        {/* Little Stars Card */}
        {littleStars && littleStars.names.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="mx-auto mt-8 max-w-2xl"
          >
            <div className="phulkari-frame rounded-3xl bg-gradient-to-b from-surface-alt to-surface p-6 text-center shadow-lg sm:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-surface">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                {t.parivar.littleStarsBadge}
              </span>

              <h3 className="mt-2 font-display text-xl font-bold text-primary sm:text-2xl">
                {t.parivar.littleStarsTitle}
              </h3>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                {littleStars.names.map((starName, idx) => (
                  <motion.span
                    key={starName}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.12 }}
                    whileHover={{ scale: 1.07, y: -2 }}
                    className="inline-flex items-center gap-2 rounded-full border border-accent bg-surface px-5 py-2 font-serif text-lg font-bold text-primary shadow-sm sm:text-xl"
                  >
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    {starName}
                  </motion.span>
                ))}
              </div>

              {littleStars.message?.[lang] && (
                <p className="mt-4 font-serif text-base italic text-ink sm:text-lg">
                  &ldquo;{littleStars.message[lang]}&rdquo;
                </p>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
