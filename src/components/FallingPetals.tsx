"use client";

import React, { useMemo } from "react";
import { useWedding } from "./WeddingProvider";

interface Petal {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: number;
  color: string;
  rotate: number;
}

export function FallingPetals() {
  const { petalsEnabled, envelopeOpened } = useWedding();

  const petals = useMemo<Petal[]>(() => {
    const colors = ["#F59E0B", "#EA580C", "#FBBF24", "#D97706", "#DC2626"];
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      left: `${(i * 7.3 + 3) % 96}%`,
      delay: `${(i * 0.9) % 7}s`,
      duration: `${9 + (i % 5) * 1.8}s`,
      size: 10 + (i % 4) * 3,
      color: colors[i % colors.length],
      rotate: (i * 47) % 360,
    }));
  }, []);

  if (!petalsEnabled || !envelopeOpened) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-fall absolute -top-6 rounded-tl-full rounded-br-full opacity-75"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 0.75}px`,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}
