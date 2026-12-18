"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Bus, MapPin, Plane, Train } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { formatVenueString, hasValidVenue } from "@/lib/utils";
import { useWedding } from "../WeddingProvider";
import { PhulkariDivider } from "../svg/HaryanviMotifs";

export function VenueTravelSection() {
  const { t } = useWedding();
  const [activeTab, setActiveTab] = useState<"groomHome" | "brideVenue">("groomHome");

  const groomValid = hasValidVenue(weddingConfig.groomHome);
  const brideValid = hasValidVenue(weddingConfig.brideVenue);

  const hasTravel = Boolean(
    weddingConfig.travelInfo &&
      (weddingConfig.travelInfo.railwayStation ||
        weddingConfig.travelInfo.busStand ||
        weddingConfig.travelInfo.airport ||
        (weddingConfig.travelInfo.hotels &&
          weddingConfig.travelInfo.hotels.length > 0))
  );

  if (!groomValid && !brideValid && !hasTravel) {
    return null;
  }

  const currentVenue =
    activeTab === "groomHome" ? weddingConfig.groomHome : weddingConfig.brideVenue;
  const currentValid = activeTab === "groomHome" ? groomValid : brideValid;

  const resolvedEmbedUrl =
    currentVenue?.embedMapUrl ||
    (currentValid && (currentVenue?.address || currentVenue?.city)
      ? `https://www.google.com/maps?q=${encodeURIComponent(
          [currentVenue.address, currentVenue.city].filter(Boolean).join(", ")
        )}&output=embed`
      : null);

  const travelCardCount =
    (weddingConfig.travelInfo?.railwayStation ? 1 : 0) +
    (weddingConfig.travelInfo?.busStand ? 1 : 0) +
    (weddingConfig.travelInfo?.airport ? 1 : 0) +
    (weddingConfig.travelInfo?.hotels && weddingConfig.travelInfo.hotels.length > 0
      ? 1
      : 0);

  const travelGridCols =
    travelCardCount === 1
      ? "sm:grid-cols-1 max-w-md mx-auto"
      : travelCardCount === 2
      ? "sm:grid-cols-2"
      : travelCardCount === 3
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id="venue-travel"
      className="bg-surface-alt/70 py-14 px-4 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl"
      >
        <div className="mb-10 text-center">
          <h2 className="font-display text-2xl font-bold text-primary sm:text-4xl">
            {t.venueTravel.sectionTitle}
          </h2>
          <p className="mt-1.5 font-serif text-base text-ink-muted sm:text-lg">
            {t.venueTravel.sectionSubtitle}
          </p>
          <PhulkariDivider className="mx-auto mt-4 h-7 w-56" />
        </div>

        {/* Venue Map Card */}
        {(groomValid || brideValid) && (
          <div className="mb-10 rounded-3xl border border-accent/60 bg-surface p-5 shadow-xl sm:p-8">
            {/* Toggle Tabs */}
            <div className="mb-6 flex flex-wrap justify-center gap-2">
              {groomValid && (
                <button
                  type="button"
                  onClick={() => setActiveTab("groomHome")}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    activeTab === "groomHome"
                      ? "bg-primary text-surface shadow"
                      : "border border-accent/60 bg-surface-alt text-primary hover:bg-accent/15"
                  }`}
                >
                  {t.venueTravel.groomHomeTab}
                </button>
              )}
              {brideValid && (
                <button
                  type="button"
                  onClick={() => setActiveTab("brideVenue")}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    activeTab === "brideVenue"
                      ? "bg-primary text-surface shadow"
                      : "border border-accent/60 bg-surface-alt text-primary hover:bg-accent/15"
                  }`}
                >
                  {t.venueTravel.brideVenueTab}
                </button>
              )}
            </div>

            {currentVenue && (
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-5">
                <div className="space-y-3 lg:col-span-2">
                  <h3 className="font-display text-xl font-bold text-primary">
                    {currentVenue.venueName || t.events.venueComingSoon}
                  </h3>
                  {currentValid ? (
                    <p className="flex items-start gap-2 text-sm text-ink">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{formatVenueString(currentVenue)}</span>
                    </p>
                  ) : (
                    <p className="text-sm italic text-ink-muted">
                      {t.events.venueComingSoon}
                    </p>
                  )}
                  {currentVenue.landmark && (
                    <p className="text-xs text-ink-muted">
                      <strong>Landmark:</strong> {currentVenue.landmark}
                    </p>
                  )}
                  {currentVenue.parkingNote && (
                    <p className="rounded-lg bg-surface-alt p-2.5 text-xs text-ink">
                      {currentVenue.parkingNote}
                    </p>
                  )}
                  {currentVenue.mapsLink && (
                    <a
                      href={currentVenue.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-surface shadow transition hover:bg-primary-dark"
                    >
                      <MapPin className="h-4 w-4" />
                      {t.venueTravel.openInMaps}
                    </a>
                  )}
                </div>

                <div className="lg:col-span-3">
                  {resolvedEmbedUrl ? (
                    <div className="overflow-hidden rounded-2xl border border-accent/50 shadow-inner">
                      <iframe
                        src={resolvedEmbedUrl}
                        title={currentVenue.venueName || "Venue Map"}
                        className="h-64 w-full border-0 sm:h-72"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  ) : (
                    <div className="flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-accent bg-surface-alt/70 p-6 text-center">
                      <MapPin className="mb-2 h-8 w-8 text-accent" />
                      <p className="font-serif text-base font-medium text-ink-muted">
                        {t.venueTravel.mapComingSoon}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Transit & Hotels */}
        {hasTravel && weddingConfig.travelInfo && (
          <div className={`grid grid-cols-1 gap-5 ${travelGridCols}`}>
            {weddingConfig.travelInfo.railwayStation && (
              <motion.div
                whileHover={{ y: -4 }}
                className="royal-card rounded-2xl bg-surface p-5"
              >
                <Train className="mb-2 h-6 w-6 text-primary" />
                <h4 className="font-display text-sm font-bold text-primary">
                  {t.venueTravel.nearestRailway}
                </h4>
                <p className="mt-1 text-sm text-ink">
                  {weddingConfig.travelInfo.railwayStation}
                </p>
              </motion.div>
            )}
            {weddingConfig.travelInfo.busStand && (
              <motion.div
                whileHover={{ y: -4 }}
                className="royal-card rounded-2xl bg-surface p-5"
              >
                <Bus className="mb-2 h-6 w-6 text-primary" />
                <h4 className="font-display text-sm font-bold text-primary">
                  {t.venueTravel.nearestBus}
                </h4>
                <p className="mt-1 text-sm text-ink">
                  {weddingConfig.travelInfo.busStand}
                </p>
              </motion.div>
            )}
            {weddingConfig.travelInfo.airport && (
              <motion.div
                whileHover={{ y: -4 }}
                className="royal-card rounded-2xl bg-surface p-5"
              >
                <Plane className="mb-2 h-6 w-6 text-primary" />
                <h4 className="font-display text-sm font-bold text-primary">
                  {t.venueTravel.nearestAirport}
                </h4>
                <p className="mt-1 text-sm text-ink">
                  {weddingConfig.travelInfo.airport}
                </p>
              </motion.div>
            )}
            {weddingConfig.travelInfo.hotels &&
              weddingConfig.travelInfo.hotels.length > 0 && (
                <motion.div
                  whileHover={{ y: -4 }}
                  className="royal-card rounded-2xl bg-surface p-5"
                >
                  <Building2 className="mb-2 h-6 w-6 text-primary" />
                  <h4 className="font-display text-sm font-bold text-primary">
                    {t.venueTravel.hotelsTitle}
                  </h4>
                  <ul className="mt-1 space-y-1.5 text-xs text-ink">
                    {weddingConfig.travelInfo.hotels.map((h) => (
                      <li key={h.name}>
                        <strong>{h.name}</strong>
                        {h.distance ? ` (${h.distance})` : ""}
                        {h.note ? ` — ${h.note}` : ""}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
          </div>
        )}
      </motion.div>
    </section>
  );
}
