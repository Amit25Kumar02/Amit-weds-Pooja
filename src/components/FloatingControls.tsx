"use client";

import React from "react";
import { Flower2 } from "lucide-react";
import { Language, weddingConfig } from "@/config/wedding";
import { useWedding } from "./WeddingProvider";

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: "hi", label: "हिन्दी" },
  { id: "en", label: "EN" },
  { id: "hinglish", label: "हरियाणवी" },
];

export function FloatingControls() {
  const {
    lang,
    setLang,
    t,
    petalsEnabled,
    togglePetals,
    envelopeOpened,
  } = useWedding();

  return (
    <>
      {/* Top Language Bar: Full-width slim bar on mobile (no text overlap), floating pill on md+ */}
      <header
        className={`fixed z-[55] flex items-center transition-all ${
          envelopeOpened
            ? "inset-x-0 top-0 justify-between border-b border-accent/60 bg-surface px-3 py-1.5 shadow-sm md:inset-x-auto md:top-3 md:right-3 md:justify-center md:rounded-full md:border-2 md:border-accent md:p-1 md:shadow-xl"
            : "top-3 right-3 rounded-full border-2 border-accent bg-surface p-1 shadow-xl"
        }`}
      >
        {envelopeOpened && (
          <span className="truncate pr-2 font-serif text-sm font-bold italic text-primary md:hidden">
            {weddingConfig.groomName} &amp; {weddingConfig.brideName}
          </span>
        )}

        <div className="flex shrink-0 items-center gap-1">
          <span className="sr-only">Language Selector</span>
          {LANG_OPTIONS.map((opt) => {
            const active = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                aria-pressed={active}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-3 sm:text-xs ${
                  active
                    ? "bg-primary text-surface shadow-sm"
                    : "text-primary hover:bg-surface-alt"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Bottom Floating Petals Toggle (visible after envelope opens) */}
      {envelopeOpened && weddingConfig.features.enablePetals && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePetals}
            aria-label={petalsEnabled ? t.footer.petalsOff : t.footer.petalsOn}
            title={petalsEnabled ? t.footer.petalsOff : t.footer.petalsOn}
            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              petalsEnabled
                ? "bg-primary text-surface"
                : "bg-surface text-primary"
            }`}
          >
            <Flower2 className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
