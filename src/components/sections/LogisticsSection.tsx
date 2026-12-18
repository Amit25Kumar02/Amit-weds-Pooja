"use client";

import React from "react";
import { motion } from "framer-motion";
import { Car, Clock, MapPin, Phone, Route } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { formatTime12h } from "@/lib/utils";
import { useWedding } from "../WeddingProvider";
import { PhulkariDivider } from "../svg/HaryanviMotifs";

export function LogisticsSection() {
  const { t, lang } = useWedding();
  const log = weddingConfig.baraatLogistics;

  if (!log) return null;

  const hasContent = Boolean(
    log.travelNote?.[lang] ||
      log.distanceKm ||
      log.travelTime ||
      log.assemblyPoint?.[lang] ||
      log.assemblyTime ||
      log.vehicleNote?.[lang] ||
      log.bhojanParkingNote?.[lang]
  );

  if (!hasContent) return null;

  const assembly12 = formatTime12h(log.assemblyTime ?? null);

  return (
    <section id="logistics" className="bg-surface py-14 px-4 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl"
      >
        <div className="mb-10 text-center">
          <h2 className="font-display text-2xl font-bold text-primary sm:text-4xl">
            {t.logistics.sectionTitle}
          </h2>
          <p className="mt-1.5 font-serif text-base text-ink-muted sm:text-lg">
            {t.logistics.sectionSubtitle}
          </p>
          <PhulkariDivider className="mx-auto mt-4 h-7 w-56" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Baraat Route */}
          {(log.travelNote?.[lang] || log.distanceKm || log.travelTime) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="royal-card rounded-2xl bg-surface-alt p-6"
            >
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Route className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold">
                  {t.logistics.routeTitle}
                </h3>
              </div>
              {log.travelNote?.[lang] && (
                <p className="text-sm leading-relaxed text-ink">
                  {log.travelNote[lang]}
                </p>
              )}
              <div className="mt-4 space-y-1.5 text-xs text-ink-muted">
                {log.distanceKm && (
                  <p>
                    <strong className="text-primary">
                      {t.logistics.distanceLabel}:
                    </strong>{" "}
                    {log.distanceKm} km
                  </p>
                )}
                {log.travelTime && (
                  <p>
                    <strong className="text-primary">
                      {t.logistics.travelTimeLabel}:
                    </strong>{" "}
                    {log.travelTime}
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* Card 2: Baraat Transport */}
          {(log.assemblyPoint?.[lang] ||
            assembly12 ||
            log.vehicleNote?.[lang] ||
            log.coordinatorPhone) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="royal-card rounded-2xl bg-surface-alt p-6"
            >
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Car className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold">
                  {t.logistics.transportTitle}
                </h3>
              </div>
              <div className="space-y-2 text-sm text-ink">
                {log.assemblyPoint?.[lang] && (
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>
                      <strong className="text-primary">
                        {t.logistics.assemblyPointLabel}:
                      </strong>{" "}
                      {log.assemblyPoint[lang]}
                    </span>
                  </p>
                )}
                {assembly12 && (
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-accent" />
                    <span>
                      <strong className="text-primary">
                        {t.logistics.assemblyTimeLabel}:
                      </strong>{" "}
                      {assembly12}
                    </span>
                  </p>
                )}
                {log.vehicleNote?.[lang] && (
                  <p className="pt-1 text-xs text-ink-muted">
                    {log.vehicleNote[lang]}
                  </p>
                )}
                {log.coordinatorPhone && (
                  <a
                    href={`tel:${log.coordinatorPhone.replace(/\s+/g, "")}`}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-surface transition hover:bg-primary-dark"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {log.coordinatorName || t.logistics.coordinatorLabel}:{" "}
                    {log.coordinatorPhone}
                  </a>
                )}
              </div>
            </motion.div>
          )}

          {/* Card 3: Bhojan Parking */}
          {log.bhojanParkingNote?.[lang] && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="royal-card rounded-2xl bg-surface-alt p-6"
            >
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Car className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold">
                  {t.logistics.bhojanParkingTitle}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-ink">
                {log.bhojanParkingNote[lang]}
              </p>
              {weddingConfig.groomHome?.parkingNote && (
                <p className="mt-2 text-xs text-ink-muted">
                  {weddingConfig.groomHome.parkingNote}
                </p>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
