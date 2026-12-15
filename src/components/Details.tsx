"use client";

import { useState } from "react";
import { wedding, type WeddingEvent } from "@/config/wedding";
import { formatDate, formatTime, googleCalendarLink, mapsLink } from "@/lib/event";
import Heading, { Divider } from "./Heading";
import { Reveal } from "./motion";

const icons = {
  date: "M5 5h14v15H5zM5 10h14M9 3v4M15 3v4",
  time: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",
  venue: "M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.800 12 21 12 21zM12 7.500a2.300 2.300 0 100 4.600 2.300 2.300 0 000-4.600z",
};

function Row({ icon, label, children }: { icon: keyof typeof icons; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-left">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold" aria-hidden>
          <path d={icons[icon]} />
        </svg>
      </span>
      <div>
        <p className="label !text-[0.55rem] text-gold">{label}</p>
        <div className="mt-1 text-lg leading-snug">{children}</div>
      </div>
    </div>
  );
}

function EventBlock({ event }: { event: WeddingEvent }) {
  const [choosing, setChoosing] = useState(false);
  const menuId = `calendar-${event.id}`;
  const otherDay = formatDate(event.start) !== formatDate(wedding.countdownTo);

  return (
    <Reveal>
      <Divider />
      <h3 className="mb-5 text-center font-script text-[2.7rem] text-gold">{event.title}</h3>
      <div className="space-y-5">
        {otherDay && <Row icon="date" label="Date">{formatDate(event.start)}</Row>}
        <Row icon="time" label="Time">{formatTime(event.start)}</Row>
        <Row icon="venue" label="Venue">
          {event.venue}
          <p className="text-base italic text-ivory/75">{event.address}</p>
        </Row>
      </div>
      <div className="mt-7 space-y-3">
        <a className="btn btn-solid" href={mapsLink(event)} target="_blank" rel="noopener noreferrer">
          Open in Google Maps
        </a>
        <button type="button" className="btn" aria-expanded={choosing} aria-controls={menuId} onClick={() => setChoosing((v) => !v)}>
          Add to Calendar
        </button>
        <div id={menuId} hidden={!choosing}>
          <div className="flex justify-center gap-7">
            <a className="py-2 underline underline-offset-4" href={googleCalendarLink(event)} target="_blank" rel="noopener noreferrer">
              Google Calendar
            </a>
            <a className="py-2 underline underline-offset-4" href={`/calendar/${event.id}`}>
              Apple / Outlook
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Details() {
  return (
    <section id="details" className="grain bg-olive px-5 py-20 text-ivory">
      <Heading kicker="Save the date" title="The Celebrations" />
      <div className="mt-4 border border-gold/25 bg-ivory/[0.04] px-5 py-7">
        <Reveal>
          <Row icon="date" label="Date">{formatDate(wedding.countdownTo)}</Row>
        </Reveal>
        {wedding.events.map((event) => (
          <EventBlock key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
