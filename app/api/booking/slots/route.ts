import { NextResponse } from "next/server";
import { bookingConfig, isValidDate, removeBusy, slotsForDate } from "@/lib/booking";
import { getBusy, googleConfigured } from "@/lib/google";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date") || "";
  if (!isValidDate(date)) return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  let slots = slotsForDate(date);
  const cfg = bookingConfig();
  let live = false;
  if (slots.length && googleConfigured()) {
    try {
      const busy = await getBusy(slots[0].start, slots[slots.length - 1].end);
      slots = removeBusy(slots, busy);
      live = true;
    } catch (e) {
      console.error("[booking/slots]", e);
    }
  }
  return NextResponse.json({ date, timezone: cfg.timezone, slotMinutes: cfg.slotMinutes, live, slots }, { headers: { "Cache-Control": "no-store" } });
}
