/** Booking rules. Edit here to change Alisa's availability. */
export const BOOKING = {
  timezone: "Asia/Dubai", // all slots are defined in UAE time
  days: [1, 2, 3, 4, 5], // 0 = Sun … 6 = Sat (Mon–Fri)
  startHour: 10, // first slot starts 10:00 UAE
  endHour: 18, // last slot ends by 18:00 UAE
  slotMinutes: 60, // length of each call (1 hour)
  minNoticeHours: 12, // earliest booking from now
  maxDaysAhead: 30, // how far ahead people can book
};

export const bookingConfig = () => BOOKING;

export type Slot = { start: string; end: string };

function tzOffsetMinutes(date: Date, tz: string) {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  const p = Object.fromEntries(dtf.formatToParts(date).map((x) => [x.type, x.value]));
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return Math.round((asUTC - date.getTime()) / 60000);
}

export function zonedToUtc(y: number, m: number, d: number, h: number, mi: number, tz: string) {
  const guess = Date.UTC(y, m - 1, d, h, mi);
  const off = tzOffsetMinutes(new Date(guess), tz);
  return new Date(guess - off * 60000);
}

export const isValidDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);

/** All candidate slots for a calendar date (in the booking timezone), before busy filtering. */
export function slotsForDate(date: string, now = new Date()): Slot[] {
  const cfg = bookingConfig();
  if (!isValidDate(date)) return [];
  const [y, m, d] = date.split("-").map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  if (!cfg.days.includes(dow)) return [];
  const earliest = now.getTime() + cfg.minNoticeHours * 3600_000;
  const latest = now.getTime() + cfg.maxDaysAhead * 86400_000;
  const out: Slot[] = [];
  for (let mins = cfg.startHour * 60; mins + cfg.slotMinutes <= cfg.endHour * 60; mins += cfg.slotMinutes) {
    const start = zonedToUtc(y, m, d, Math.floor(mins / 60), mins % 60, cfg.timezone);
    const end = new Date(start.getTime() + cfg.slotMinutes * 60000);
    if (start.getTime() < earliest || start.getTime() > latest) continue;
    out.push({ start: start.toISOString(), end: end.toISOString() });
  }
  return out;
}

export function removeBusy(slots: Slot[], busy: { start: string; end: string }[]) {
  return slots.filter((s) => {
    const a = Date.parse(s.start), b = Date.parse(s.end);
    return !busy.some((x) => a < Date.parse(x.end) && b > Date.parse(x.start));
  });
}
