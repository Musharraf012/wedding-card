import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/amiri/400.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { wedding } from "@/config/wedding";
import { formatDate } from "@/lib/event";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = wedding.siteUrl || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

const title = `${wedding.groom} & ${wedding.bride} | Wedding Invitation`;
const description = `${wedding.family.name} invites you to celebrate on ${formatDate(wedding.countdownTo)}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#4c5736", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
