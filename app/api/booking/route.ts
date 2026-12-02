import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { bookingConfig, removeBusy, slotsForDate } from "@/lib/booking";
import { createMeeting, getBusy, googleConfigured } from "@/lib/google";
import { emailTemplate, esc, mailConfigured, sendMail } from "@/lib/mail";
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
        const meetHtml = meet ? `<p><a href="${meet}" style="display:inline-block;background:#ec5b13;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">Join Google Meet</a></p><p style="font-size:13px;color:#6e6058">${meet}</p>` : "";
        await Promise.allSettled([
          sendMail({
            to: email, replyTo: site.email,
            subject: `Your call with Alisa D'Souza is confirmed · ${whenVisitor}`,
            text: `Hi ${name},\n\nYour free consultation with Alisa is confirmed for ${whenVisitor}.\n${meet ? `Google Meet: ${meet}\n` : ""}\nA calendar invite has also been sent to this email.\n\nSee you soon,\nALISA PR`,
            html: emailTemplate("Your call is confirmed", `<p>Hi ${esc(name)},</p><p>Your free 30-minute consultation with <strong>Alisa D'Souza</strong> is booked for:</p><p style="font-size:18px"><strong>${esc(whenVisitor)}</strong></p>${meetHtml}<p>A Google Calendar invite has been sent to this address too. Need to reschedule? Just reply to this email or WhatsApp ${site.phone}.</p>`),
          }),
          sendMail({
            to: process.env.SMTP_USER || site.email, replyTo: email,
            subject: `New call booked: ${name}${company ? ` (${company})` : ""} · ${whenDubai}`,
            text: `${description}\n\nWhen: ${whenDubai}\nMeet: ${meet}`,
            html: emailTemplate("New consultation booked", `<p style="font-size:18px;margin:0 0 4px"><strong>${esc(whenDubai)}</strong></p><p style="margin:0 0 16px;color:#6e6058">Client's local time: ${esc(whenVisitor)}</p><p style="font-size:13px;color:#6e6058">The event has been added to your Google Calendar in UAE time.</p><pre style="white-space:pre-wrap;font-family:Arial;font-size:14px;background:#fff7f0;padding:16px;border-radius:12px">${esc(description)}</pre>${meet ? `<p><a href="${meet}">${meet}</a></p>` : ""}`),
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
      subject: "Your call with Alisa D'Souza: new time",
      body: `Hi ${name},\n\nThank you for booking a call. Unfortunately ${whenVisitor} doesn't work on my side. Could we do one of these instead?\n\n- \n- \n\nBest,\nAlisa`,
    }).toString().replace(/\+/g, "%20");
    try {
      await sendMail({
        to: process.env.SMTP_USER || site.email, replyTo: email,
        subject: `Call request: ${name} · ${whenDubai}`,
        text: `${description}\n\nRequested time: ${whenDubai}\n(Calendar booking is not connected, please confirm manually.)`,
        html: emailTemplate("New call request", `<p>Requested time: <strong>${esc(whenDubai)}</strong></p><p style="color:#6e6058">Client's local time: ${esc(whenVisitor)}</p><p style="margin:24px 0 8px"><a href="${calLink}" style="display:inline-block;background:#ec5b13;color:#fff;padding:14px 24px;border-radius:999px;text-decoration:none;font-weight:bold">✓ Accept &amp; send invite</a>
          &nbsp;<a href="${declineLink}" style="display:inline-block;border:1px solid #d9c6b8;color:#16120f;padding:13px 22px;border-radius:999px;text-decoration:none;font-weight:bold">Suggest another time</a></p>
          <p style="font-size:13px;color:#6e6058;margin:0 0 20px">“Accept” opens Google Calendar with the time, the client as a guest and a Google Meet link already filled in. Just click <strong>Save</strong>, then <strong>Send</strong>, and the client gets the invite.</p>
          <pre style="white-space:pre-wrap;font-family:Arial;font-size:14px">${esc(description)}</pre>`),
      });
      await sendMail({
        to: email, replyTo: site.email,
        subject: "We've received your call request · ALISA PR",
        text: `Hi ${name}, thanks for booking a call for ${whenVisitor}. Alisa will confirm with a Google Meet invite shortly.`,
        html: emailTemplate("Request received", `<p>Hi ${esc(name)},</p><p>Thanks for requesting a call for <strong>${esc(whenVisitor)}</strong>. Alisa will confirm shortly with a Google Meet invite.</p>`),
      }).catch(() => {});
      return NextResponse.json({ ok: true, confirmed: false, when: whenVisitor });
    } catch (e) {
      console.error("[booking:mail]", e);
    }
  }

  return NextResponse.json({ error: `Online booking is temporarily unavailable. Please WhatsApp Alisa on ${site.phone}.` }, { status: 503 });
}
