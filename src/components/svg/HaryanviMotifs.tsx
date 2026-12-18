"use client";

import React from "react";

interface SvgProps {
  className?: string;
}

export function GaneshMotif({ className = "w-24 h-24" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Shri Ganesh Illustration"
    >
      {/* Outer Halo */}
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke="var(--theme-accent)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        opacity="0.7"
      />
      <circle
        cx="60"
        cy="60"
        r="48"
        stroke="var(--theme-primary)"
        strokeWidth="1"
        opacity="0.35"
      />
      {/* Crown (Mukut) */}
      <path
        d="M44 36 C44 26, 52 18, 60 15 C68 18, 76 26, 76 36 Z"
        fill="var(--theme-accent)"
        stroke="var(--theme-primary)"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="14" r="3" fill="var(--theme-primary)" />
      {/* Ears */}
      <path
        d="M42 42 C24 38, 22 58, 34 66 C38 68, 42 63, 43 56"
        fill="var(--theme-surface-alt)"
        stroke="var(--theme-primary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M78 42 C96 38, 98 58, 86 66 C82 68, 78 63, 77 56"
        fill="var(--theme-surface-alt)"
        stroke="var(--theme-primary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Head & Trunk */}
      <path
        d="M42 40 C42 32, 78 32, 78 40 C80 50, 76 62, 68 68 C62 72, 58 76, 59 84 C60 91, 68 92, 72 87 C74 84, 71 80, 68 82"
        fill="var(--theme-surface)"
        stroke="var(--theme-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tilak */}
      <path
        d="M60 36 V44 M57 40 H63"
        stroke="var(--theme-primary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="60" cy="46" r="1.8" fill="var(--theme-accent)" />
      {/* Eyes */}
      <path
        d="M48 48 Q51 45 54 48"
        stroke="var(--theme-primary)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M66 48 Q69 45 72 48"
        stroke="var(--theme-primary)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Base Lotus */}
      <path
        d="M36 96 Q60 106 84 96 Q72 88 60 92 Q48 88 36 96 Z"
        fill="var(--theme-accent)"
        opacity="0.85"
      />
    </svg>
  );
}

export function MandalaMotif({ className = "w-64 h-64" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="var(--theme-accent)" strokeWidth="1" opacity="0.55">
        <circle cx="100" cy="100" r="92" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="80" />
        <circle cx="100" cy="100" r="60" strokeDasharray="6 3" />
        <circle cx="100" cy="100" r="36" />
        <circle cx="100" cy="100" r="14" fill="var(--theme-accent)" opacity="0.2" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <path d="M100 20 Q112 40 100 60 Q88 40 100 20 Z" />
              <path d="M100 64 Q106 78 100 86 Q94 78 100 64 Z" />
              <circle cx="100" cy="13" r="2.2" fill="var(--theme-primary)" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function PaisleyKairi({ className = "w-12 h-12" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M34 8 C18 8, 12 24, 14 38 C16 50, 28 56, 40 52 C50 48, 52 36, 44 28 C38 22, 30 24, 30 30 C30 35, 36 37, 39 34"
        stroke="var(--theme-accent)"
        strokeWidth="2.2"
        fill="var(--theme-accent)"
        fillOpacity="0.12"
        strokeLinecap="round"
      />
      <circle cx="28" cy="40" r="3" fill="var(--theme-primary)" />
      <circle cx="22" cy="30" r="2" fill="var(--theme-accent)" />
    </svg>
  );
}

export function PhulkariDivider({ className = "w-full max-w-md h-8" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 400 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="10" y1="16" x2="145" y2="16" stroke="var(--theme-accent)" strokeWidth="1.2" opacity="0.7" />
      <line x1="255" y1="16" x2="390" y2="16" stroke="var(--theme-accent)" strokeWidth="1.2" opacity="0.7" />
      {/* Phulkari geometric diamond stitch */}
      {[168, 200, 232].map((cx, idx) => (
        <g key={cx}>
          <polygon
            points={`${cx},4 ${cx + 12},16 ${cx},28 ${cx - 12},16`}
            fill={idx === 1 ? "var(--theme-primary)" : "var(--theme-accent)"}
            fillOpacity={idx === 1 ? "0.9" : "0.35"}
            stroke="var(--theme-accent)"
            strokeWidth="1.5"
          />
          <polygon
            points={`${cx},10 ${cx + 6},16 ${cx},22 ${cx - 6},16`}
            fill="var(--theme-surface)"
          />
        </g>
      ))}
    </svg>
  );
}

export function SanjhiMotif({ className = "w-16 h-16" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="40,6 74,40 40,74 6,40"
        stroke="var(--theme-primary)"
        strokeWidth="1.5"
        fill="var(--theme-accent)"
        fillOpacity="0.1"
      />
      <polygon
        points="40,16 64,40 40,64 16,40"
        stroke="var(--theme-accent)"
        strokeWidth="1.5"
      />
      <circle cx="40" cy="40" r="8" fill="var(--theme-primary)" />
      <circle cx="40" cy="40" r="3" fill="var(--theme-surface)" />
      <circle cx="40" cy="11" r="2" fill="var(--theme-primary)" />
      <circle cx="40" cy="69" r="2" fill="var(--theme-primary)" />
      <circle cx="11" cy="40" r="2" fill="var(--theme-primary)" />
      <circle cx="69" cy="40" r="2" fill="var(--theme-primary)" />
    </svg>
  );
}

export function MarigoldToran({ className = "w-full h-10" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 600 44"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Garland arcs */}
      {Array.from({ length: 10 }).map((_, i) => {
        const x1 = i * 60;
        const x2 = x1 + 60;
        const cx = x1 + 30;
        return (
          <g key={i}>
            <path
              d={`M ${x1} 4 Q ${cx} 26 ${x2} 4`}
              stroke="var(--theme-secondary)"
              strokeWidth="2"
              fill="none"
            />
            <circle cx={x1 + 15} cy="13" r="4.5" fill="#F59E0B" />
            <circle cx={cx} cy="18" r="5.5" fill="#EA580C" />
            <circle cx={x1 + 45} cy="13" r="4.5" fill="#F59E0B" />
            {/* Hanging mango leaf + bell */}
            <path
              d={`M ${cx} 23 L ${cx - 3} 32 Q ${cx} 36 ${cx + 3} 32 Z`}
              fill="var(--theme-secondary)"
            />
            <circle cx={cx} cy="38" r="2.2" fill="var(--theme-accent)" />
          </g>
        );
      })}
    </svg>
  );
}

export function KrishnaArjunChariot({ className = "w-full max-w-md h-40" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 400 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kurukshetra Shri Krishna Arjun Chariot Motif"
    >
      <defs>
        <radialGradient id="chakraGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--theme-accent)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--theme-accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rathGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="var(--theme-accent)" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
      </defs>

      {/* Ornate Ground Line */}
      <line
        x1="18"
        y1="134"
        x2="382"
        y2="134"
        stroke="url(#rathGold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="46"
        y1="139"
        x2="354"
        y2="139"
        stroke="var(--theme-accent)"
        strokeWidth="0.9"
        strokeDasharray="4 4"
        opacity="0.6"
      />

      {/* Radiant Divine Aura Behind Krishna & Arjun */}
      <circle cx="136" cy="68" r="52" fill="url(#chakraGlow)" />
      <circle
        cx="136"
        cy="68"
        r="44"
        stroke="var(--theme-accent)"
        strokeWidth="1.1"
        strokeDasharray="3 4"
        opacity="0.65"
      />
      <circle
        cx="136"
        cy="68"
        r="36"
        stroke="var(--theme-primary)"
        strokeWidth="0.8"
        opacity="0.3"
      />

      {/* Mast & Flowing Hanuman Dhwaj Banner */}
      <line
        x1="126"
        y1="68"
        x2="126"
        y2="10"
        stroke="url(#rathGold)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="126" cy="9" r="3" fill="var(--theme-accent)" />
      <path
        d="M126 12 Q148 16 168 13 Q158 21 170 27 Q148 25 126 29 Z"
        fill="var(--theme-primary)"
        stroke="var(--theme-accent)"
        strokeWidth="1.4"
      />
      <circle cx="144" cy="20" r="2.5" fill="var(--theme-accent-light)" />

      {/* Arjun Silhouette (with Quiver & Gandiva Bow) */}
      <g>
        {/* Quiver */}
        <path
          d="M93 52 L98 68"
          stroke="var(--theme-accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Crown */}
        <path
          d="M101 44 L105 36 L109 44 Z"
          fill="var(--theme-accent)"
        />
        <circle cx="105" cy="48" r="6" fill="var(--theme-primary-dark)" />
        <path
          d="M96 68 C96 56, 114 56, 114 68 Z"
          fill="var(--theme-primary-dark)"
        />
        {/* Gandiva Bow */}
        <path
          d="M88 38 C76 48, 76 62, 88 72"
          stroke="url(#rathGold)"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <line
          x1="88"
          y1="38"
          x2="88"
          y2="72"
          stroke="var(--theme-accent-light)"
          strokeWidth="0.9"
        />
        <line
          x1="82"
          y1="55"
          x2="100"
          y2="55"
          stroke="var(--theme-accent)"
          strokeWidth="1.5"
        />
      </g>

      {/* Shri Krishna Silhouette (with Mor-Pankh Peacock Feather Crown) */}
      <g>
        {/* Mor-Pankh */}
        <path
          d="M148 35 Q154 27 159 32 Q156 38 149 38 Z"
          fill="var(--theme-secondary)"
          stroke="var(--theme-accent)"
          strokeWidth="1"
        />
        <circle cx="154" cy="33" r="1.4" fill="var(--theme-accent-light)" />
        {/* Crown & Head */}
        <path
          d="M142 42 L147 34 L152 42 Z"
          fill="var(--theme-accent)"
        />
        <circle cx="147" cy="46" r="6.2" fill="var(--theme-primary-dark)" />
        {/* Torso & Pitambara Shoulder Drape */}
        <path
          d="M137 68 C137 55, 157 55, 157 68 Z"
          fill="var(--theme-primary-dark)"
        />
        <path
          d="M140 58 Q147 64 155 58"
          stroke="var(--theme-accent)"
          strokeWidth="1.6"
          fill="none"
        />
      </g>

      {/* Ornate Carved Chariot Body (Rath) */}
      <path
        d="M72 70 Q84 68 92 68 L168 68 Q178 68 184 74 L172 108 L82 108 Q74 92 72 70 Z"
        fill="var(--theme-primary)"
        stroke="url(#rathGold)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Carved Gold Side Scallops & Lotus Trim */}
      <path
        d="M82 75 L174 75 M86 101 L168 101"
        stroke="var(--theme-accent-light)"
        strokeWidth="1"
        opacity="0.7"
      />
      <path
        d="M96 88 Q106 80 116 88 Q126 96 136 88 Q146 80 156 88"
        stroke="var(--theme-accent)"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Rear Finial Scroll */}
      <path
        d="M74 71 Q64 60 72 52"
        stroke="url(#rathGold)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Ornate 12-Spoke Chariot Wheel */}
      <g>
        <circle
          cx="128"
          cy="110"
          r="23"
          fill="var(--theme-surface)"
          stroke="url(#rathGold)"
          strokeWidth="3.5"
        />
        <circle
          cx="128"
          cy="110"
          r="18"
          stroke="var(--theme-primary)"
          strokeWidth="1"
          opacity="0.5"
        />
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <line
            key={deg}
            x1="128"
            y1="89"
            x2="128"
            y2="131"
            stroke="var(--theme-primary)"
            strokeWidth="1.4"
            transform={`rotate(${deg} 128 110)`}
          />
        ))}
        <circle
          cx="128"
          cy="110"
          r="5.5"
          fill="var(--theme-accent)"
          stroke="var(--theme-primary)"
          strokeWidth="1.5"
        />
      </g>

      {/* Golden Reins & Chariot Pole (Yoke) */}
      <path
        d="M155 58 Q210 74 268 74"
        stroke="var(--theme-accent)"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M155 60 Q218 78 292 72"
        stroke="var(--theme-accent-light)"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M176 92 Q220 96 264 88"
        stroke="url(#rathGold)"
        strokeWidth="2.4"
        fill="none"
      />

      {/* Background Prancing Horse (Gold) */}
      <g opacity="0.92">
        {/* Flowing Tail */}
        <path
          d="M234 86 Q220 90 218 106 Q226 102 232 95 Z"
          fill="var(--theme-accent)"
        />
        {/* Body, Arched Neck & Head */}
        <path
          d="M234 88 C236 78, 250 76, 264 78 C270 72, 276 58, 286 55 L296 62 L292 68 L283 66 C281 74, 282 84, 278 92 L288 106 L284 114 L272 100 L264 132 L258 132 L262 98 L244 98 L236 132 L230 132 L236 96 Z"
          fill="var(--theme-accent)"
          stroke="var(--theme-primary)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Plume */}
        <path
          d="M284 54 Q288 45 294 49"
          stroke="var(--theme-primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Foreground Prancing Horse (Ivory & Maroon Harness) */}
      <g>
        {/* Flowing Tail */}
        <path
          d="M254 90 Q238 94 235 112 Q245 107 252 99 Z"
          fill="var(--theme-primary)"
        />
        {/* Body, Arched Neck & Head */}
        <path
          d="M254 92 C256 80, 272 78, 288 80 C295 72, 302 56, 314 53 L326 61 L321 68 L311 65 C308 75, 308 86, 304 95 L322 104 L318 112 L298 103 L290 133 L283 133 L287 101 L266 101 L256 133 L249 133 L256 99 Z"
          fill="var(--theme-surface-alt)"
          stroke="var(--theme-primary)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Bridle & Gold Saddle Cloth */}
        <path
          d="M266 81 L282 81 L279 94 L263 94 Z"
          fill="var(--theme-primary)"
          stroke="var(--theme-accent)"
          strokeWidth="1.2"
        />
        <circle cx="313" cy="60" r="1.4" fill="var(--theme-primary)" />
        {/* Head Plume */}
        <path
          d="M312 52 Q316 42 323 47"
          stroke="var(--theme-accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function DiyaMotif({
  className = "w-14 h-14",
  animateFlame = true,
}: SvgProps & { animateFlame?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Glow */}
      <circle cx="32" cy="24" r="16" fill="var(--theme-accent)" opacity="0.2" />
      {/* Flame */}
      <g className={animateFlame ? "animate-flame origin-[32px_34px]" : ""}>
        <path
          d="M32 10 C25 20, 25 30, 32 34 C39 30, 39 20, 32 10 Z"
          fill="#F59E0B"
        />
        <path
          d="M32 16 C28.5 22, 28.5 29, 32 32 C35.5 29, 35.5 22, 32 16 Z"
          fill="#FEF08A"
        />
      </g>
      {/* Diya Bowl */}
      <path
        d="M12 36 Q32 42 52 36 C50 48, 42 52, 32 52 C22 52, 14 48, 12 36 Z"
        fill="var(--theme-primary)"
        stroke="var(--theme-accent)"
        strokeWidth="1.8"
      />
      <ellipse cx="32" cy="36" rx="20" ry="3.5" fill="var(--theme-accent)" opacity="0.65" />
    </svg>
  );
}

export function KalashMotif({ className = "w-12 h-12" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Mango leaves */}
      <path d="M32 22 C24 14, 16 16, 18 24" stroke="var(--theme-secondary)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 22 C40 14, 48 16, 46 24" stroke="var(--theme-secondary)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Coconut */}
      <circle cx="32" cy="18" r="7" fill="#8B5A2B" stroke="var(--theme-accent)" strokeWidth="1.2" />
      {/* Pot */}
      <path
        d="M24 25 L40 25 L38 29 C46 33, 46 47, 39 52 L25 52 C18 47, 18 33, 26 29 Z"
        fill="var(--theme-accent)"
        stroke="var(--theme-primary)"
        strokeWidth="1.8"
      />
      <path d="M27 38 L37 38 M32 33 L32 43" stroke="var(--theme-primary)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SafaPagriMotif({ className = "w-12 h-12" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Kalgi feather */}
      <path
        d="M32 10 Q42 8 44 18 Q36 22 32 24"
        fill="var(--theme-accent)"
        stroke="var(--theme-primary)"
        strokeWidth="1.5"
      />
      {/* Pagri folds */}
      <path
        d="M14 38 C14 24, 50 24, 50 38 C50 44, 14 44, 14 38 Z"
        fill="var(--theme-primary)"
        stroke="var(--theme-accent)"
        strokeWidth="1.8"
      />
      <path d="M18 33 Q32 27 46 33" stroke="var(--theme-accent)" strokeWidth="1.5" />
      <path d="M16 38 Q32 32 48 38" stroke="var(--theme-accent)" strokeWidth="1.5" />
      {/* Tail */}
      <path
        d="M44 41 L52 54 L42 52 L40 42"
        fill="var(--theme-primary)"
        stroke="var(--theme-accent)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function ShehnaiMotif({ className = "w-12 h-12" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 48 L42 18 L46 22 L16 52 Z"
        fill="var(--theme-primary)"
        stroke="var(--theme-accent)"
        strokeWidth="1.5"
      />
      <path
        d="M40 16 L54 10 L54 24 L46 22 Z"
        fill="var(--theme-accent)"
        stroke="var(--theme-primary)"
        strokeWidth="1.5"
      />
      <circle cx="24" cy="39" r="1.5" fill="var(--theme-surface)" />
      <circle cx="29" cy="34" r="1.5" fill="var(--theme-surface)" />
      <circle cx="34" cy="29" r="1.5" fill="var(--theme-surface)" />
    </svg>
  );
}

export function SunIcon({ className = "w-5 h-5" }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="#F59E0B" stroke="var(--theme-primary)" strokeWidth="1.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="12"
          y1="2.5"
          x2="12"
          y2="5"
          stroke="#F59E0B"
          strokeWidth="1.8"
          strokeLinecap="round"
          transform={`rotate(${deg} 12 12)`}
        />
      ))}
    </svg>
  );
}

export function MoonStarsIcon({ className = "w-5 h-5" }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14.5 3.5A8.5 8.5 0 1 0 20.5 14.5A7 7 0 0 1 14.5 3.5Z"
        fill="var(--theme-accent)"
        stroke="var(--theme-primary)"
        strokeWidth="1.4"
      />
      <circle cx="17" cy="6" r="1" fill="var(--theme-accent)" />
      <circle cx="20" cy="9" r="0.8" fill="var(--theme-accent)" />
    </svg>
  );
}

export function WheatSarsonField({ className = "w-full h-24" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 1200 110"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rolling Haryana farmland hills */}
      <path
        d="M0 90 Q300 58 600 84 T1200 76 L1200 110 L0 110 Z"
        fill="var(--theme-primary-dark)"
        opacity="0.35"
      />
      <path
        d="M0 98 Q400 72 800 94 T1200 88 L1200 110 L0 110 Z"
        fill="var(--theme-primary-dark)"
        opacity="0.65"
      />
      {/* Sarson (mustard) & Wheat stalks */}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = 20 + i * 40;
        const h = 42 + ((i * 17) % 28);
        const isSarson = i % 2 === 0;
        return (
          <g key={i}>
            <path
              d={`M ${x} 108 Q ${x + (i % 3 === 0 ? 4 : -4)} ${108 - h / 2} ${x} ${108 - h}`}
              stroke="var(--theme-accent)"
              strokeWidth="1.6"
              opacity="0.85"
            />
            {isSarson ? (
              <g fill="#FBBF24" opacity="0.9">
                <circle cx={x} cy={108 - h} r="3" />
                <circle cx={x - 3} cy={108 - h + 5} r="2.2" />
                <circle cx={x + 3} cy={108 - h + 6} r="2.2" />
              </g>
            ) : (
              <ellipse
                cx={x}
                cy={108 - h + 4}
                rx="2.5"
                ry="7"
                fill="var(--theme-accent-light)"
                opacity="0.8"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
