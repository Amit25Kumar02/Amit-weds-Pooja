import {
  Language,
  VenueConfig,
  WeddingConfig,
  WeddingEventConfig,
} from "@/config/wedding";

export function formatTime12h(time24: string | null): string | null {
  if (!time24) return null;
  const match = time24.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return time24;
  let hour = parseInt(match[1], 10);
  const minute = match[2];
  const period = hour >= 12 ? "PM" : "AM";
  if (hour === 0) hour = 12;
  else if (hour > 12) hour -= 12;
  return `${hour}:${minute} ${period}`;
}

export function formatDateReadable(
  dateStr: string | null,
  lang: Language
): string | null {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;

  const locale = lang === "hi" || lang === "hinglish" ? "hi-IN" : "en-IN";
  return parsed.toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function resolveEventDate(
  event: WeddingEventConfig,
  config: WeddingConfig
): string | null {
  if (event.date) return event.date;
  if (event.isMainDay && config.weddingDate) return config.weddingDate;
  // Vidai next morning after main wedding date
  if (event.id === "vidai" && config.weddingDate) {
    const d = new Date(`${config.weddingDate}T00:00:00`);
    if (!Number.isNaN(d.getTime())) {
      d.setDate(d.getDate() + 1);
      return d.toISOString().slice(0, 10);
    }
  }
  return null;
}

export function resolveVenue(
  event: WeddingEventConfig,
  config: WeddingConfig
): VenueConfig | null {
  return event.locationRef === "groomHome"
    ? config.groomHome
    : config.brideVenue;
}

export function formatVenueString(venue: VenueConfig | null): string {
  if (!venue) return "";
  return [venue.venueName, venue.address, venue.city]
    .filter((v): v is string => Boolean(v && v.trim()))
    .join(", ");
}

export function hasValidVenue(venue: VenueConfig | null): boolean {
  if (!venue) return false;
  const name = venue.venueName?.toLowerCase() ?? "";
  if (
    !venue.address &&
    !venue.mapsLink &&
    (name.includes("jald hi") || name.includes("coming soon") || !name)
  ) {
    return false;
  }
  return Boolean(venue.venueName || venue.address);
}

export function getCountdownTargetDate(config: WeddingConfig): Date | null {
  if (!config.weddingDate) return null;

  let targetDateStr = config.weddingDate;
  let targetTimeStr = "12:00";

  if (config.countdownTarget === "bhojan") {
    const bhojan = config.events.find((e) => e.id === "bhojan");
    targetDateStr = bhojan?.date || config.weddingDate;
    targetTimeStr = bhojan?.startTime || "12:00";
  } else if (config.countdownTarget === "baraat") {
    const baraat = config.events.find((e) => e.id === "baraat-nikasi");
    targetDateStr = baraat?.date || config.weddingDate;
    targetTimeStr = baraat?.startTime || "20:00";
  } else {
    const firstDated = config.events.find((e) => e.enabled && e.date);
    if (firstDated?.date) {
      targetDateStr = firstDated.date;
      targetTimeStr = firstDated.startTime || "10:00";
    }
  }

  const dt = new Date(`${targetDateStr}T${targetTimeStr}:00+05:30`);
  return Number.isNaN(dt.getTime()) ? null : dt;
}
