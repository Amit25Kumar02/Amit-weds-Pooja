"use client";

import React from "react";
import { EventIconType } from "@/config/wedding";

interface EventIconProps {
  type: EventIconType;
  className?: string;
}

export function EventIllustration({ type, className = "w-12 h-12" }: EventIconProps) {
  switch (type) {
    case "bhojan":
      // Traditional Thali with katoris
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="var(--theme-surface-alt)" stroke="var(--theme-accent)" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="19" stroke="var(--theme-primary)" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="24" cy="24" r="5" fill="var(--theme-accent)" opacity="0.8" />
          <circle cx="40" cy="24" r="5" fill="var(--theme-primary)" opacity="0.8" />
          <circle cx="32" cy="39" r="7" fill="var(--theme-accent-light)" stroke="var(--theme-primary)" strokeWidth="1.5" />
          <circle cx="44" cy="37" r="3.5" fill="var(--theme-secondary)" opacity="0.8" />
        </svg>
      );

    case "baraat":
      // Dhol + Ghodi + Moon
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Moon */}
          <path d="M46 10 A7 7 0 1 0 54 18 A5.5 5.5 0 0 1 46 10 Z" fill="var(--theme-accent)" />
          {/* Dhol */}
          <ellipse cx="22" cy="40" rx="12" ry="8" fill="var(--theme-primary)" stroke="var(--theme-accent)" strokeWidth="1.8" />
          <ellipse cx="12" cy="40" rx="3" ry="8" fill="var(--theme-surface-alt)" stroke="var(--theme-accent)" strokeWidth="1.5" />
          <path d="M16 33 L20 47 L24 33 L28 47" stroke="var(--theme-accent)" strokeWidth="1.2" />
          {/* Ghodi silhouette */}
          <path
            d="M36 48 L36 36 C36 30, 42 26, 48 27 L52 21 L56 24 L51 31 L51 48 L47 48 L47 39 L40 39 L40 48 Z"
            fill="var(--theme-accent)"
            stroke="var(--theme-primary)"
            strokeWidth="1.3"
          />
        </svg>
      );

    case "ghudchadi":
      // Decorated Ghodi
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="var(--theme-surface-alt)" stroke="var(--theme-accent)" strokeWidth="1.5" />
          <path
            d="M18 46 L18 32 C18 25, 28 22, 36 24 L43 16 L48 20 L42 29 L42 46 L37 46 L37 36 L23 36 L23 46 Z"
            fill="var(--theme-primary)"
            stroke="var(--theme-accent)"
            strokeWidth="1.8"
          />
          <circle cx="44" cy="21" r="1.5" fill="var(--theme-surface)" />
          <path d="M24 27 L34 27" stroke="var(--theme-accent)" strokeWidth="2" />
        </svg>
      );

    case "bhaat":
    case "mata":
      // Matka (Earthen pot)
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M24 16 L40 16 L37 22 C47 26, 48 44, 38 50 L26 50 C16 44, 17 26, 27 22 Z" fill="var(--theme-primary)" stroke="var(--theme-accent)" strokeWidth="2" />
          <path d="M20 34 Q32 40 44 34" stroke="var(--theme-accent)" strokeWidth="1.5" />
          <circle cx="32" cy="12" r="4" fill="var(--theme-accent)" />
        </svg>
      );

    case "banna":
      // Charpai & Folk Music
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="28" width="40" height="8" rx="2" fill="var(--theme-accent)" stroke="var(--theme-primary)" strokeWidth="1.8" />
          <line x1="16" y1="36" x2="16" y2="48" stroke="var(--theme-primary)" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="48" y1="36" x2="48" y2="48" stroke="var(--theme-primary)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M20 28 L24 36 M28 28 L32 36 M36 28 L40 36" stroke="var(--theme-primary)" strokeWidth="1.2" />
          <path d="M30 18 L30 10 L38 8 L38 16" stroke="var(--theme-primary)" strokeWidth="1.8" />
          <circle cx="28" cy="19" r="2.5" fill="var(--theme-primary)" />
        </svg>
      );

    case "pheras":
      // Sacred Havan Kund & Fire
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 12 C24 22, 24 32, 32 36 C40 32, 40 22, 32 12 Z" fill="#F59E0B" />
          <path d="M32 19 C28 25, 28 31, 32 34 C36 31, 36 25, 32 19 Z" fill="#FEF08A" />
          <polygon points="14,38 50,38 44,50 20,50" fill="var(--theme-primary)" stroke="var(--theme-accent)" strokeWidth="2" />
        </svg>
      );

    case "jaimala":
      // Twin Floral Garlands
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="25" cy="32" r="14" stroke="var(--theme-primary)" strokeWidth="3" strokeDasharray="4 2" />
          <circle cx="39" cy="32" r="14" stroke="var(--theme-accent)" strokeWidth="3" strokeDasharray="4 2" />
        </svg>
      );

    case "haldi":
      // Haldi Bowl & Mango Leaf
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M16 32 Q32 38 48 32 C46 46, 38 50, 32 50 C26 50, 18 46, 16 32 Z" fill="#F59E0B" stroke="var(--theme-primary)" strokeWidth="1.8" />
          <ellipse cx="32" cy="32" rx="16" ry="4" fill="#FDE047" />
          <path d="M38 28 L48 16" stroke="var(--theme-secondary)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "mehndi":
      // Mehndi Cone & Paisley
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M20 46 L42 14 L50 22 Z" fill="var(--theme-secondary)" stroke="var(--theme-accent)" strokeWidth="1.6" />
          <circle cx="18" cy="48" r="2.5" fill="var(--theme-primary)" />
          <circle cx="28" cy="52" r="2" fill="var(--theme-secondary)" />
        </svg>
      );

    case "sangeet":
      // Dholak & Music
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="36" rx="18" ry="10" fill="var(--theme-primary)" stroke="var(--theme-accent)" strokeWidth="2" />
          <path d="M22 28 L26 44 L32 27 L38 44 L42 28" stroke="var(--theme-accent)" strokeWidth="1.5" />
          <path d="M26 18 L26 10 L34 8 L34 16" stroke="var(--theme-primary)" strokeWidth="1.8" />
          <circle cx="24" cy="19" r="2.5" fill="var(--theme-primary)" />
        </svg>
      );

    case "milni":
    case "roka":
    case "vidai":
    case "reception":
    default:
      // Shubh Kalash / Celebration emblem
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="var(--theme-surface-alt)" stroke="var(--theme-accent)" strokeWidth="2" />
          <polygon points="32,14 48,32 32,50 16,32" fill="var(--theme-primary)" opacity="0.85" stroke="var(--theme-accent)" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="6" fill="var(--theme-accent)" />
        </svg>
      );
  }
}
