"use client";

import { useState } from "react";
import type { WeddingEvent } from "@/config/wedding";
import { formatDate, formatTime, googleCalendarLink, mapsLink } from "@/lib/event";
import { Reveal } from "./motion";

export default function EventCard({ event }: { event: WeddingEvent }) {
  const [choosing, setChoosing] = useState(false);
  const menuId = `calendar-${event.id}`;

  return (
    <Reveal>
      <article className="rounded-t-[999px] rounded-b-3xl border border-gold bg-ivory p-2 shadow-lg shadow-sage-dark/10">
        <div className="rounded-t-[999px] rounded-b-2xl border border-gold/40 px-5 pt-20 pb-7 text-center">
          <h3 className="font-script text-6xl text-sage-dark">{event.title}</h3>
          <p className="mt-4 text-lg font-medium">{formatDate(event.start)}</p>
          <p className="label mt-1">{formatTime(event.start)}</p>
          <p className="mt-5 text-2xl font-semibold">{event.venue}</p>
          <p className="text-lg">{event.address}</p>

          <div className="mt-6 flex flex-col gap-3">
            <a className="btn btn-solid" href={mapsLink(event)} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
            <button type="button" className="btn" aria-expanded={choosing} aria-controls={menuId} onClick={() => setChoosing((v) => !v)}>
              Add to Calendar
            </button>
            <div id={menuId} hidden={!choosing} className="text-base">
              <div className="flex justify-center gap-6">
                <a className="py-2 underline underline-offset-4" href={googleCalendarLink(event)} target="_blank" rel="noopener noreferrer">
                  Google Calendar
                </a>
                <a className="py-2 underline underline-offset-4" href={`/calendar/${event.id}`}>
                  Apple / Outlook
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
