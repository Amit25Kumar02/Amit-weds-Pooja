"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, MessageCircle, Phone, Share2 } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { useWedding } from "../WeddingProvider";
import { DiyaMotif, WheatSarsonField } from "../svg/HaryanviMotifs";

export function FooterSection() {
  const { t, lang } = useWedding();
  const [copied, setCopied] = useState(false);

  const handleShareWhatsApp = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `Ram Ram! ${weddingConfig.groomName} & ${weddingConfig.brideName} ke Shubh Vivah ka saadar amantran: ${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard errors
    }
  };

  const gaonSuffix = weddingConfig.varPaksh.gaon
    ? ` (${weddingConfig.varPaksh.gaon})`
    : "";

  return (
    <footer className="relative overflow-hidden bg-primary-dark pt-14 text-surface">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <DiyaMotif className="mx-auto mb-3 h-14 w-14" />

        {/* Contacts */}
        {weddingConfig.contacts.length > 0 && (
          <div className="mb-10">
            <h2 className="font-display text-xl font-bold text-accent-light sm:text-2xl">
              {t.footer.contactsTitle}
            </h2>
            <div
              className={`mt-5 grid grid-cols-1 gap-4 ${
                weddingConfig.contacts.length >= 3
                  ? "sm:grid-cols-3"
                  : "sm:grid-cols-2"
              }`}
            >
              {weddingConfig.contacts.map((c) => {
                const digits = c.phone.replace(/\D/g, "");
                return (
                  <motion.div
                    key={`${c.name}-${c.phone}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    whileHover={{ y: -3 }}
                    className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-accent/40 bg-primary/50 p-4 backdrop-blur-sm transition-shadow hover:shadow-xl"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-surface">
                        {c.name}
                      </p>
                      <p className="text-xs text-accent-light">
                        {c.relation[lang]}
                      </p>
                      <p className="mt-1 text-sm font-medium text-surface/90">
                        {c.phone}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={`tel:${c.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-accent/60 bg-surface/10 px-3.5 py-1.5 text-xs font-semibold text-surface transition hover:bg-surface/20"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {t.footer.callLabel}
                      </a>
                      {c.whatsapp && (
                        <a
                          href={`https://wa.me/${digits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-600"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          {t.footer.whatsappLabel}
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Share on WhatsApp */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary-dark shadow-lg transition hover:bg-accent-light"
          >
            <Share2 className="h-4 w-4" />
            {t.footer.shareButton}
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/60 bg-surface/10 px-4 py-3 text-xs font-semibold text-accent-light transition hover:bg-surface/20"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                {t.footer.copiedLink}
              </>
            ) : (
              "Copy Link"
            )}
          </button>
        </div>

        {/* Waiting Line & Hashtag */}
        <p className="font-serif text-lg font-semibold text-accent-light sm:text-xl">
          {t.footer.waitingLine} {weddingConfig.varPaksh.familyName}
          {gaonSuffix} {t.footer.waitingSuffix}
        </p>

        {weddingConfig.hashtag && (
          <p className="mt-2 font-display text-sm tracking-widest text-surface/85">
            {weddingConfig.hashtag}
          </p>
        )}

        <p className="mt-4 text-xs text-surface/70">{t.footer.madeWithLove}</p>
      </div>

      {/* Haryana Wheat & Sarson Field Silhouette */}
      <div className="mt-6 w-full">
        <WheatSarsonField className="h-20 w-full sm:h-28" />
      </div>
    </footer>
  );
}
