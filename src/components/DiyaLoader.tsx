"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { DiyaMotif } from "./svg/HaryanviMotifs";

export function DiyaLoader() {
  const [visible, setVisible] = useState(weddingConfig.features.showDiyaLoader);

  useEffect(() => {
    if (!weddingConfig.features.showDiyaLoader) return;
    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-primary-dark text-surface"
          aria-live="polite"
          aria-label="Loading wedding invitation"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-3"
          >
            <DiyaMotif className="h-20 w-20" />
            <p className="font-hindi text-lg tracking-wider text-accent-light">
              ॥ श्री गणेशाय नमः ॥
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
