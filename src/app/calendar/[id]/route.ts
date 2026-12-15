import { wedding } from "@/config/wedding";
import { icsFile } from "@/lib/event";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => wedding.events.map((e) => ({ id: e.id }));

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = wedding.events.find((e) => e.id === id);
  if (!event) return new Response("Not found", { status: 404 });
  return new Response(icsFile(event), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${event.id}.ics"`,
    },
  });
}
