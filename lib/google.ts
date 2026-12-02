const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API = "https://www.googleapis.com/calendar/v3";

export const googleConfigured = () =>
  Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REFRESH_TOKEN);

/** "primary" = the main calendar of the Google account that ran `npm run google:auth`. */
const CALENDAR_ID = "primary";
const calendarId = () => encodeURIComponent(CALENDAR_ID);

let cached: { token: string; exp: number } | null = null;

async function accessToken() {
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google token error ${res.status}: ${await res.text()}`);
  const j = (await res.json()) as { access_token: string; expires_in: number };
  cached = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  return j.access_token;
}

async function gfetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await accessToken();
  const res = await fetch(API + path, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init.headers || {}) },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google Calendar error ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

export async function getBusy(timeMin: string, timeMax: string) {
  const id = CALENDAR_ID;
  const j = await gfetch<{ calendars: Record<string, { busy: { start: string; end: string }[] }> }>("/freeBusy", {
    method: "POST",
    body: JSON.stringify({ timeMin, timeMax, items: [{ id }] }),
  });
  return Object.values(j.calendars)[0]?.busy ?? [];
}

export async function createMeeting(opts: {
  summary: string; description: string; start: string; end: string; timezone: string;
  attendee: { email: string; name: string }; requestId: string;
}) {
  return gfetch<{ id: string; htmlLink: string; hangoutLink?: string; conferenceData?: { entryPoints?: { uri: string; entryPointType: string }[] } }>(
    `/calendars/${calendarId()}/events?conferenceDataVersion=1&sendUpdates=all`,
    {
      method: "POST",
      body: JSON.stringify({
        summary: opts.summary,
        description: opts.description,
        start: { dateTime: opts.start, timeZone: opts.timezone },
        end: { dateTime: opts.end, timeZone: opts.timezone },
        attendees: [{ email: opts.attendee.email, displayName: opts.attendee.name }],
        guestsCanModify: false,
        reminders: { useDefault: false, overrides: [{ method: "email", minutes: 1440 }, { method: "popup", minutes: 15 }] },
        conferenceData: { createRequest: { requestId: opts.requestId, conferenceSolutionKey: { type: "hangoutsMeet" } } },
      }),
    },
  );
}
