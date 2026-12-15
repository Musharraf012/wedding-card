import { wedding, type WeddingEvent } from "@/config/wedding";

const fmt = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: wedding.timeZone, ...options }).format(new Date(iso));

export const formatDate = (iso: string) =>
  fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export const formatTime = (iso: string) =>
  `${fmt(iso, { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase()} ${wedding.timeZoneLabel}`;

/** 20270214T053000Z */
const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");

const summary = (e: WeddingEvent) => `${e.title}: ${wedding.bride} & ${wedding.groom}`;
const place = (e: WeddingEvent) => `${e.venue}, ${e.address}`;

export const mapsLink = (e: WeddingEvent) =>
  e.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place(e))}`;

export const googleCalendarLink = (e: WeddingEvent) =>
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: summary(e),
    dates: `${stamp(e.start)}/${stamp(e.end)}`,
    location: place(e),
  });

export function icsFile(e: WeddingEvent) {
  const esc = (s: string) => s.replace(/[\;,]/g, "\\$&").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//wedding-invitation//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}-${stamp(e.start)}@wedding-invitation`,
    `DTSTAMP:${stamp(e.start)}`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${stamp(e.end)}`,
    `SUMMARY:${esc(summary(e))}`,
    `LOCATION:${esc(place(e))}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
