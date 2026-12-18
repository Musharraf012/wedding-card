/**
 * All wedding details come from environment variables (see .env.example).
 * Locally: put them in .env.local. On Vercel: Settings > Environment Variables, then Redeploy.
 * Anything left empty falls back to the sample value written next to it below.
 *
 * NOTE: each variable must be written out in full (process.env.NEXT_PUBLIC_X). Next.js
 * replaces them at build time, so looking them up dynamically would not work.
 */
export type WeddingEvent = {
  id: string;              // used in the calendar link: /calendar/<id>
  title: string;
  start: string;           // ISO 8601 WITH offset, e.g. 2027-02-14T11:00:00+05:30
  end: string;
  venue: string;
  address: string;
  mapsUrl?: string;        // Google Maps share link; if empty, venue + address is searched
};

const v = (value: string | undefined, fallback = "") => (value?.trim() ? value.trim() : fallback);

/** "Dr. Zaid" -> "Z" */
const initial = (name: string) => name.replace(/^(dr|mr|mrs|ms|prof|hafiz|mufti)\.?\s+/i, "").charAt(0).toUpperCase();

const bride = v(process.env.NEXT_PUBLIC_BRIDE_NAME, "Saniya");
const groom = v(process.env.NEXT_PUBLIC_GROOM_NAME, "Dr. Zaid");

const nikkahStart = v(process.env.NEXT_PUBLIC_NIKKAH_START, "2027-02-14T11:00:00+05:30");

const maybeEvent = (e: WeddingEvent) => (e.start ? [e] : []);

export const wedding = {
  /** Your live address, e.g. "https://saniya-zaid.vercel.app". Empty = detected on Vercel. */
  siteUrl: v(process.env.NEXT_PUBLIC_SITE_URL),

  bride,
  groom,
  brideParents: v(process.env.NEXT_PUBLIC_BRIDE_PARENTS, "D/o Mr. Imran & Mrs. Sana Rahman"),
  groomParents: v(process.env.NEXT_PUBLIC_GROOM_PARENTS, "S/o Mr. Faisal & Mrs. Huma Siddiqui"),
  monogram: {
    first: v(process.env.NEXT_PUBLIC_MONOGRAM_FIRST, initial(groom)),
    second: v(process.env.NEXT_PUBLIC_MONOGRAM_SECOND, initial(bride)),
  },

  verse: {
    arabic: "هُنَّ لِبَاسٌ لَكُمْ وَأَنْتُمْ لِبَاسٌ لَهُنَّ",
    translation: "They are clothing for you and you are clothing for them.",
    source: "Surah Al-Baqarah 2:187",
    line: v(process.env.NEXT_PUBLIC_VERSE_LINE, "Two families and one new beginning, by the grace of Allah."),
  },

  family: {
    name: v(process.env.NEXT_PUBLIC_FAMILY_NAME, "The Rahman Family"),
    message: v(process.env.NEXT_PUBLIC_INVITE_MESSAGE, "cordially invite you to join us in celebrating the Nikkah of"),
  },

  welcome: v(process.env.NEXT_PUBLIC_WELCOME_MESSAGE, "Your company and your duas would mean a great deal to us."),

  /** The countdown target. Defaults to the Nikkah start. */
  countdownTo: v(process.env.NEXT_PUBLIC_COUNTDOWN_TO, nikkahStart),
  timeZone: v(process.env.NEXT_PUBLIC_TIME_ZONE, "Asia/Kolkata"), // IANA name, used to print dates and times
  timeZoneLabel: v(process.env.NEXT_PUBLIC_TIME_ZONE_LABEL, "IST"),

  events: [
    ...maybeEvent({
      id: "nikah",
      title: v(process.env.NEXT_PUBLIC_NIKKAH_TITLE, "The Nikkah"),
      start: nikkahStart,
      end: v(process.env.NEXT_PUBLIC_NIKKAH_END, "2027-02-14T13:00:00+05:30"),
      venue: v(process.env.NEXT_PUBLIC_NIKKAH_VENUE, "Sample Masjid"),
      address: v(process.env.NEXT_PUBLIC_NIKKAH_ADDRESS, "Alkapuri, Vadodara, Gujarat"),
      mapsUrl: v(process.env.NEXT_PUBLIC_NIKKAH_MAPS_URL),
    }),
    // Set NEXT_PUBLIC_DINNER_START=none to remove the dinner card.
    ...maybeEvent({
      id: "dinner",
      title: v(process.env.NEXT_PUBLIC_DINNER_TITLE, "Wedding Dinner"),
      start: v(process.env.NEXT_PUBLIC_DINNER_START, "2027-02-14T20:30:00+05:30").replace(/^none$/i, ""),
      end: v(process.env.NEXT_PUBLIC_DINNER_END, "2027-02-14T23:30:00+05:30"),
      venue: v(process.env.NEXT_PUBLIC_DINNER_VENUE, "Sample Banquet Lawn"),
      address: v(process.env.NEXT_PUBLIC_DINNER_ADDRESS, "Gotri Road, Vadodara, Gujarat"),
      mapsUrl: v(process.env.NEXT_PUBLIC_DINNER_MAPS_URL),
    }),
  ] satisfies WeddingEvent[],

  closing: {
    headline: v(process.env.NEXT_PUBLIC_CLOSING_HEADLINE, "A new chapter begins, In sha Allah."),
    arabic: "بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    translation: "May Allah bless you, shower His blessings upon you, and unite you both in goodness.",
    note: v(process.env.NEXT_PUBLIC_CLOSING_NOTE, "With love and gratitude, we look forward to celebrating with you."),
  },

  /** Replace the files in /public, or change the paths here. */
  assets: {
    music: v(process.env.NEXT_PUBLIC_MUSIC_PATH, "/audio/background.mpeg"),
    hero: "/art/hero.webp",
    backdrop: "/art/backdrop.webp",
    divider: "/art/divider.webp",
  },
};
