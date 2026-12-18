"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, CalendarPlus, Clock, Download, MapPin } from "lucide-react";
import { weddingConfig, WeddingEventConfig } from "@/config/wedding";
import {
  formatDateReadable,
  formatTime12h,
  formatVenueString,
  hasValidVenue,
  resolveEventDate,
  resolveVenue,
} from "@/lib/utils";
import { buildGoogleCalendarUrl, downloadEventIcs } from "@/lib/calendar";
import { useWedding } from "../WeddingProvider";
import { EventIllustration } from "../svg/EventIcons";
import {
  MoonStarsIcon,
  PhulkariDivider,
  SunIcon,
} from "../svg/HaryanviMotifs";

const MAIN_DAY_ORDER = [
  "bhojan",
  "ghudchadi",
  "baraat-nikasi",
  "milni",
  "jaimala",
  "pheras",
];

function TimeOfDayBadge({ timeOfDay }: { timeOfDay: WeddingEventConfig["timeOfDay"] }) {
  const { t } = useWedding();
  const isDay = timeOfDay === "day";
  const label =
    timeOfDay === "day"
      ? t.events.dayLabel
      : timeOfDay === "evening"
      ? t.events.eveningLabel
      : t.events.nightLabel;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/60 bg-surface-alt px-2.5 py-0.5 text-[11px] font-semibold text-primary">
      {isDay ? <SunIcon className="h-3.5 w-3.5" /> : <MoonStarsIcon className="h-3.5 w-3.5" />}
      {label}
    </span>
  );
}

function EventCard({ event }: { event: WeddingEventConfig }) {
  const { t, lang } = useWedding();

  const resolvedDate = resolveEventDate(event, weddingConfig);
  const readableDate = formatDateReadable(resolvedDate, lang);
  const venue = resolveVenue(event, weddingConfig);
  const venueValid = hasValidVenue(venue);
  const venueText = venueValid ? formatVenueString(venue) : t.events.venueComingSoon;

  const start12 = formatTime12h(event.startTime);
  const end12 = formatTime12h(event.endTime);
  const timeText = start12
    ? end12
      ? `${start12} – ${end12}`
      : start12
    : t.events.timeComingSoon;

  const hostLabel =
    event.hostSide === "var"
      ? t.events.varHostLabel
      : t.events.vadhuHostLabel;

  const gcalUrl = resolvedDate ? buildGoogleCalendarUrl(event, weddingConfig) : null;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="royal-card flex h-full flex-col justify-between rounded-2xl bg-surface p-4 sm:p-5"
    >
      <div>
        {/* Top Meta Row: Time of Day + Host + Tags */}
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          <TimeOfDayBadge timeOfDay={event.timeOfDay} />
          <span
            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
              event.hostSide === "var"
                ? "bg-primary/10 text-primary"
                : "bg-secondary/10 text-secondary"
            }`}
          >
            {hostLabel}
          </span>
          {event.id === "baraat-nikasi" && (
            <span className="rounded-md bg-accent/20 px-2 py-0.5 text-[11px] font-semibold text-primary">
              {t.events.nikasiFromGroom}
            </span>
          )}
          {event.endsNextDay && (
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
              {t.events.nextDayTag}
            </span>
          )}
        </div>

        {/* Title Row: Full Width for Icon + Title + Subtitle */}
        <div className="mb-3 flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/50 bg-surface-alt sm:h-12 sm:w-12">
            <EventIllustration
              type={event.icon}
              className="h-9 w-9 sm:h-10 sm:w-10"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-display text-base font-bold leading-snug text-primary sm:text-lg">
              {event.name[lang]}
            </h4>
            <p className="mt-0.5 text-xs font-medium text-ink-muted">
              {event.subtitle[lang]}
            </p>
          </div>
        </div>

        {/* Date, Time, Venue */}
        <div className="space-y-1.5 text-sm text-ink">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-accent" />
            <span className={readableDate ? "font-medium" : "italic text-ink-muted"}>
              {readableDate ?? t.events.dateComingSoon}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-accent" />
            <span className={start12 ? "font-medium" : "italic text-ink-muted"}>
              {timeText}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span className={venueValid ? "font-medium" : "italic text-ink-muted"}>
              {venueText}
            </span>
          </div>
        </div>

        {/* Optional Note & Dress Code */}
        {event.note?.[lang] && (
          <p className="mt-3 rounded-lg bg-surface-alt/80 p-2.5 text-xs italic text-ink">
            {event.note[lang]}
          </p>
        )}
        {event.dressCode?.[lang] && (
          <p className="mt-2 text-xs text-ink-muted">
            <strong className="text-primary">{t.events.dressCodeLabel}:</strong>{" "}
            {event.dressCode[lang]}
          </p>
        )}
      </div>

      {/* Actions: Maps + Calendar (only when available) */}
      {(venue?.mapsLink || gcalUrl) && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-accent/25 pt-3">
          {venue?.mapsLink && (
            <a
              href={venue.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-surface transition hover:bg-primary-dark"
            >
              <MapPin className="h-3.5 w-3.5" />
              {t.events.viewOnMaps}
            </a>
          )}
          {gcalUrl && (
            <>
              <a
                href={gcalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent px-2.5 py-1.5 text-xs font-semibold text-primary transition hover:bg-surface-alt"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                {t.events.googleCalendar}
              </a>
              <button
                type="button"
                onClick={() => downloadEventIcs(event, weddingConfig)}
                className="inline-flex items-center gap-1 rounded-lg border border-accent/60 px-2.5 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-alt"
              >
                <Download className="h-3.5 w-3.5" />
                .ics
              </button>
            </>
          )}
        </div>
      )}
    </motion.article>
  );
}

export function EventsSection() {
  const { t } = useWedding();

  const enabledEvents = useMemo(
    () => weddingConfig.events.filter((e) => e.enabled),
    []
  );

  // Main day events in chronological order
  const mainDayEvents = useMemo(() => {
    const main = enabledEvents.filter(
      (e) =>
        e.isMainDay ||
        MAIN_DAY_ORDER.includes(e.id) ||
        (weddingConfig.weddingDate && e.date === weddingConfig.weddingDate)
    );
    return main.sort((a, b) => {
      const ia = MAIN_DAY_ORDER.indexOf(a.id);
      const ib = MAIN_DAY_ORDER.indexOf(b.id);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (a.startTime && b.startTime) return a.startTime.localeCompare(b.startTime);
      return 0;
    });
  }, [enabledEvents]);

  return (
    <section
      id="events"
      className="bg-surface-alt/60 py-14 px-4 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-bold text-primary sm:text-4xl">
            {t.events.sectionTitle}
          </h2>
          <p className="mt-1.5 font-serif text-base text-ink-muted sm:text-lg">
            {t.events.sectionSubtitle}
          </p>
          <p className="mt-1 text-sm font-medium italic text-primary">
            &ldquo;{t.events.haryanviScheduleNote}&rdquo;
          </p>
          <PhulkariDivider className="mx-auto mt-4 h-7 w-56" />
        </div>

        {/* Main Wedding Day Timeline ("Aaj ka Karyakram") */}
        <div className="rounded-3xl border-2 border-accent/70 bg-surface p-4 shadow-xl sm:p-8">
          <div className="mb-6 flex flex-col gap-3 border-b border-accent/30 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <span className="inline-block rounded-full bg-primary px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-surface">
                {t.events.mainDayBadge}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-primary sm:text-2xl">
                {t.events.mainDayTitle}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] font-semibold sm:text-xs">
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-amber-900">
                <SunIcon className="h-3.5 w-3.5 shrink-0" /> {t.events.dayBhojanTitle}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-2.5 py-1 text-primary">
                <MoonStarsIcon className="h-3.5 w-3.5 shrink-0" /> {t.events.nightBaraatTitle}
              </span>
            </div>
          </div>

          {/* Responsive Vertical Timeline (Mobile & Desktop) */}
          <div className="relative space-y-5 pl-6 sm:space-y-6 sm:pl-8">
            <div
              className="absolute bottom-4 left-2.5 top-4 w-0.5 bg-gradient-to-b from-amber-500 via-primary to-primary-dark sm:left-3.5"
              aria-hidden="true"
            />
            {mainDayEvents.map((ev, idx) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative"
              >
                <span className="absolute -left-[22px] top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-primary text-[10px] font-bold text-surface shadow sm:-left-[29px] sm:top-6">
                  {idx + 1}
                </span>
                <EventCard event={ev} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
