import { WeddingConfig, WeddingEventConfig } from "@/config/wedding";
import { formatVenueString, resolveEventDate, resolveVenue } from "./utils";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function toIcsDateTime(dateStr: string, timeStr: string | null, addDays = 0): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = (timeStr || "12:00").split(":").map(Number);
  const dt = new Date(y, m - 1, d + addDays, hh || 12, mm || 0, 0);
  return `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(
    dt.getHours()
  )}${pad(dt.getMinutes())}00`;
}

export function buildGoogleCalendarUrl(
  event: WeddingEventConfig,
  config: WeddingConfig
): string | null {
  const dateStr = resolveEventDate(event, config);
  if (!dateStr) return null;

  const start = toIcsDateTime(dateStr, event.startTime);
  let end: string;
  if (event.endTime) {
    const rollsOver =
      Boolean(event.endsNextDay) ||
      (event.startTime !== null && event.endTime < event.startTime);
    end = toIcsDateTime(dateStr, event.endTime, rollsOver ? 1 : 0);
  } else {
    // Default 3-hour duration, or next morning 06:00 if endsNextDay
    if (event.endsNextDay) {
      end = toIcsDateTime(dateStr, "06:00", 1);
    } else {
      const [y, m, d] = dateStr.split("-").map(Number);
      const [hh, mm] = (event.startTime || "12:00").split(":").map(Number);
      const dt = new Date(y, m - 1, d, (hh || 12) + 3, mm || 0, 0);
      end = `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(
        dt.getHours()
      )}${pad(dt.getMinutes())}00`;
    }
  }

  const venue = resolveVenue(event, config);
  const location = formatVenueString(venue);
  const title = `${event.name.en} — ${config.groomName} & ${config.brideName}`;
  const details = `${event.subtitle.en}${
    event.note?.en ? `\n${event.note.en}` : ""
  }\n${config.hashtag}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
    ctz: "Asia/Kolkata",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadEventIcs(
  event: WeddingEventConfig,
  config: WeddingConfig
): void {
  const dateStr = resolveEventDate(event, config);
  if (!dateStr) return;

  const start = toIcsDateTime(dateStr, event.startTime);
  let end: string;
  if (event.endTime) {
    const rollsOver =
      Boolean(event.endsNextDay) ||
      (event.startTime !== null && event.endTime < event.startTime);
    end = toIcsDateTime(dateStr, event.endTime, rollsOver ? 1 : 0);
  } else if (event.endsNextDay) {
    end = toIcsDateTime(dateStr, "06:00", 1);
  } else {
    const [y, m, d] = dateStr.split("-").map(Number);
    const [hh, mm] = (event.startTime || "12:00").split(":").map(Number);
    const dt = new Date(y, m - 1, d, (hh || 12) + 3, mm || 0, 0);
    end = `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(
      dt.getHours()
    )}${pad(dt.getMinutes())}00`;
  }

  const venue = resolveVenue(event, config);
  const location = formatVenueString(venue).replace(/,/g, "\\,");
  const title = `${event.name.en} - ${config.groomName} & ${config.brideName}`;
  const description = `${event.subtitle.en} ${config.hashtag}`.trim();

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Haryanvi Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}-${dateStr}@wedding.local`,
    `DTSTAMP:${toIcsDateTime(dateStr, "00:00")}Z`,
    `DTSTART;TZID=Asia/Kolkata:${start}`,
    `DTEND;TZID=Asia/Kolkata:${end}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
