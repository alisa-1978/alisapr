import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { bookingConfig, removeBusy, slotsForDate } from "@/lib/booking";
import { createMeeting, getBusy, googleConfigured } from "@/lib/google";
import { mailConfigured, sendMail } from "@/lib/mail";
import { bookingConfirmedEmail, bookingReceivedEmail, button, esc, internalEmail } from "@/lib/emails";
import { clean, clientIp, isEmail, rateLimit } from "@/lib/rate";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!rateLimit("book:" + clientIp(req), 5)) return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (clean(body.company_website)) return NextResponse.json({ ok: true }); // honeypot

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const company = clean(body.company, 160);
  const service = clean(body.service, 120);
  const notes = clean(body.notes, 2000);
  const start = clean(body.start, 40);
  let visitorTz = clean(body.timezone, 60) || "UTC";
  try { new Intl.DateTimeFormat("en-GB", { timeZone: visitorTz }); } catch { visitorTz = "UTC"; }

  if (!name || !isEmail(email) || !start) return NextResponse.json({ error: "Please add your name, a valid email and pick a time." }, { status: 400 });

  const cfg = bookingConfig();
  const dubaiDate = new Intl.DateTimeFormat("en-CA", { timeZone: cfg.timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(start));
  let slots = slotsForDate(dubaiDate);
  const slot = slots.find((s) => s.start === new Date(start).toISOString());
  if (!slot) return NextResponse.json({ error: "That time is no longer available. Please choose another slot." }, { status: 409 });

  const fmt = (tz: string) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZoneName: "short" }).format(new Date(slot.start));
  const plain = (tz: string) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date(slot.start));
  const whenDubai = `${plain(cfg.timezone)} UAE time (GST)`;
  const whenVisitor = `${fmt(visitorTz)} (${visitorTz.replace(/_/g, " ")})`;
  // Short forms for subject lines, e.g. "Thu, 3 Dec · 10:30 am"
  const short = (tz: string) => {
    const d = new Date(slot.start);
    const day = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "short", day: "numeric", month: "short" }).format(d);
    const time = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true }).format(d);
    return `${day} · ${time}`;
  };
  const shortUAE = `${short(cfg.timezone)} UAE`;
  const shortVisitor = visitorTz === cfg.timezone ? shortUAE : `${short(visitorTz)} (${visitorTz.split("/").pop()!.replace(/_/g, " ")} time)`;
  const who = `${name}${company ? ` – ${company}` : ""}`;
  const city = (tz: string) => tz.split("/").pop()!.replace(/_/g, " ");
  const nice = (tz: string) => {
    const d = new Date(slot.start);
    const day = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
    const time = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true }).format(d);
    return `${day} · ${time}`;
  };
  const sameZone = visitorTz === cfg.timezone || nice(visitorTz) === nice(cfg.timezone);
  const niceLocal = sameZone ? `${nice(cfg.timezone)} (UAE time)` : `${nice(visitorTz)} (${city(visitorTz)} time)`;
  const niceUAE = `${nice(cfg.timezone)} (UAE time)`;
  const detailRows = (): [string, string][] => [
    ["When (UAE)", esc(niceUAE)],
    ["Client's local time", sameZone ? "Same as UAE" : esc(`${nice(visitorTz)} · ${visitorTz}`)],
    ["Name", esc(name)],
    ["Email", `<a href="mailto:${esc(email)}" style="color:#b9430a">${esc(email)}</a>`],
    ["Phone / WhatsApp", phone ? `<a href="https://wa.me/${phone.replace(/[^0-9]/g, "")}" style="color:#b9430a">${esc(phone)}</a>` : ""],
    ["Company", esc(company)],
    ["Interested in", esc(service)],
  ];

  const description = [
    `Free consultation booked via ${site.url}`,
    "",
    `When (UAE): ${whenDubai}`,
    `Client's timezone: ${visitorTz}`,
    `Client's local time: ${fmt(visitorTz)}`,
    "",
    `Name: ${name}`, `Email: ${email}`, phone && `Phone: ${phone}`, company && `Company: ${company}`, service && `Interested in: ${service}`,
    notes && `\nNotes:\n${notes}`,
  ].filter(Boolean).join("\n");

  // 1) Preferred path: Google Calendar event with Meet link, invites sent to both parties by Google.
  if (googleConfigured()) {
    try {
      slots = removeBusy([slot], await getBusy(slot.start, slot.end));
      if (!slots.length) return NextResponse.json({ error: "Sorry, that slot was just taken. Please choose another time." }, { status: 409 });

      const ev = await createMeeting({
        summary: `ALISA PR × ${company || name}: Free consultation`,
        description,
        start: slot.start, end: slot.end, timezone: cfg.timezone,
        attendee: { email, name },
        requestId: randomUUID(),
      });
      const meet = ev.hangoutLink || ev.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri || "";

      if (mailConfigured()) {
        const client = bookingConfirmedEmail({ name, whenLocal: niceLocal, whenUAE: niceUAE, sameZone, meet, service });
        await Promise.allSettled([
          sendMail({
            to: email, replyTo: site.email,
            subject: `Confirmed: Your free consultation with Alisa D'Souza · ${shortVisitor}`,
            text: client.text,
            html: client.html,
          }),
          sendMail({
            to: process.env.SMTP_USER || site.email, replyTo: email,
            subject: `[Call Booked] ${shortUAE} | ${who}${service ? ` | ${service}` : ""}`,
            text: `${description}\n\nMeet: ${meet}`,
            html: internalEmail({
              preheader: `${niceUAE} with ${who}`,
              eyebrow: "New booking from the website",
              title: `Call booked with ${esc(name.split(" ")[0])}`,
              actions: meet ? button("Join Google Meet", meet) + button("Reply to client", `mailto:${encodeURIComponent(email)}`, "outline") : button("Reply to client", `mailto:${encodeURIComponent(email)}`),
              note: "The event is already in your Google Calendar (UAE time) and the client has received the invite.",
              rows: detailRows(),
              message: notes,
            }),
          }),
        ]);
      }
      return NextResponse.json({ ok: true, confirmed: true, meetLink: meet, when: whenVisitor });
    } catch (e) {
      console.error("[booking]", e);
      // fall through to email request
    }
  }

  // 2) Fallback: email the request so Alisa can confirm manually.
  if (mailConfigured()) {
    const gcal = (d: string) => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const calLink = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE",
      text: `ALISA PR × ${company || name}: Free consultation`,
      dates: `${gcal(slot.start)}/${gcal(slot.end)}`,
      ctz: cfg.timezone,
      details: description,
      add: email,
      crm: "AVAILABLE",
    }).toString() + "&vcon=meet";
    const declineLink = `mailto:${encodeURIComponent(email)}?` + new URLSearchParams({
      subject: "Your consultation with Alisa D'Souza: a new time",
      body: `Hi ${name},\n\nThank you for booking a call. Unfortunately ${whenVisitor} doesn't work on my side. Could we do one of these instead?\n\n- \n- \n\nBest,\nAlisa`,
    }).toString().replace(/\+/g, "%20");
    try {
      await sendMail({
        to: process.env.SMTP_USER || site.email, replyTo: email,
        subject: `[Call Request – Action Needed] ${shortUAE} | ${who}${service ? ` | ${service}` : ""}`,
        text: `${description}\n\nRequested time: ${whenDubai}\n(Calendar booking is not connected, please confirm manually.)`,
        html: internalEmail({
          preheader: `${niceUAE} requested by ${who}. Accept with one click.`,
          eyebrow: "Action needed · website booking",
          title: `${esc(name.split(" ")[0])} would like a call`,
          actions: button("✓ Accept &amp; send invite", calLink) + button("Suggest another time", declineLink, "outline"),
          note: "“Accept” opens Google Calendar with the time, the client as a guest and a Google Meet link filled in. Click <strong>Save</strong>, then <strong>Send</strong>, and the client receives the invite.",
          rows: detailRows(),
          message: notes,
        }),
      });
      await sendMail({
        to: email, replyTo: site.email,
        subject: `Received: Your consultation request with Alisa D'Souza · ${shortVisitor}`,
        ...(({ text, html }) => ({ text, html }))(bookingReceivedEmail({ name, whenLocal: niceLocal, whenUAE: niceUAE, sameZone, service })),
      }).catch(() => {});
      return NextResponse.json({ ok: true, confirmed: false, when: whenVisitor });
    } catch (e) {
      console.error("[booking:mail]", e);
    }
  }

  return NextResponse.json({ error: `Online booking is temporarily unavailable. Please WhatsApp Alisa on ${site.phone}.` }, { status: 503 });
}
