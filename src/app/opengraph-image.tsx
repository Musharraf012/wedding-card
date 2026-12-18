import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { wedding } from "@/config/wedding";
import { formatDate } from "@/lib/event";

export const alt = `${wedding.groom} & ${wedding.bride} wedding invitation`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (path: string) => readFile(join(process.cwd(), "node_modules/@fontsource", path));

export default async function OgImage() {
  const [serif, script] = await Promise.all([
    font("cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff"),
    font("pinyon-script/files/pinyon-script-latin-400-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#4c5736", padding: 28 }}>
        <div
          style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            background: "#faf6ea", border: "3px solid #c29b6e", borderRadius: "300px 300px 24px 24px",
            color: "#4c5736", fontFamily: "Serif",
          }}
        >
          <div style={{ fontSize: 34, letterSpacing: 10, color: "#84672a" }}>WEDDING INVITATION</div>
          <div style={{ fontFamily: "Script", fontSize: 126, marginTop: 18, padding: "0 30px" }}>
            {`${wedding.groom} & ${wedding.bride}`}
          </div>
          <div style={{ width: 220, height: 2, background: "#c29b6e", marginTop: 26 }} />
          <div style={{ fontSize: 42, marginTop: 26 }}>{formatDate(wedding.countdownTo)}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Serif", data: serif, weight: 500 },
        { name: "Script", data: script, weight: 400 },
      ],
    },
  );
}
