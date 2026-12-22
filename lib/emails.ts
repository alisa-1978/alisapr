/**
 * Branded, email-client-safe HTML templates (tables + inline styles, web-safe fonts).
 * Works in Gmail, Outlook, Apple Mail and on mobile.
 */
import { site } from "./site";

const C = {
  orange: "#ec5b13",
  orangeDeep: "#b9430a",
  peach: "#fff0e5",
  cream: "#fffaf5",
  ink: "#16120f",
  muted: "#6e6058",
  line: "#f1e2d6",
};

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/* ── building blocks ───────────────────────────────────────── */

export function button(label: string, href: string, variant: "primary" | "dark" | "outline" = "primary") {
  const bg = variant === "primary" ? C.orange : variant === "dark" ? C.ink : "#ffffff";
  const color = variant === "outline" ? C.ink : "#ffffff";
  const border = variant === "outline" ? `1px solid ${C.line}` : `1px solid ${bg}`;
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="display:inline-table;margin:0 8px 10px 0"><tr>
    <td style="border-radius:999px;background:${bg};border:${border}">
      <a href="${href}" target="_blank" style="display:inline-block;padding:14px 26px;font-family:${SANS};font-size:15px;font-weight:700;color:${color};text-decoration:none;border-radius:999px">${label}</a>
    </td></tr></table>`;
}

export function detailsCard(rows: [string, string][], title?: string) {
  const body = rows
    .filter(([, v]) => v)
    .map(
      ([k, v], i) => `<tr>
        <td style="padding:12px 0;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${SANS};font-size:13px;color:${C.muted};width:38%;vertical-align:top">${k}</td>
        <td style="padding:12px 0;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${SANS};font-size:15px;color:${C.ink};font-weight:600;vertical-align:top">${v}</td>
      </tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.peach};border-radius:18px;margin:24px 0">
    <tr><td style="padding:20px 24px">
      ${title ? `<p style="margin:0 0 4px;font-family:${SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:700;color:${C.orangeDeep}">${title}</p>` : ""}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}</table>
    </td></tr></table>`;
}

export function steps(title: string, items: [string, string][]) {
  const rows = items
    .map(
      ([t, d], i) => `<tr>
        <td width="44" style="vertical-align:top;padding:0 0 18px">
          <div style="width:30px;height:30px;line-height:30px;border-radius:999px;background:${C.orange};color:#fff;text-align:center;font-family:${SERIF};font-size:14px">${i + 1}</div>
        </td>
        <td style="vertical-align:top;padding:4px 0 18px">
          <p style="margin:0;font-family:${SANS};font-size:15px;font-weight:700;color:${C.ink}">${t}</p>
          <p style="margin:4px 0 0;font-family:${SANS};font-size:14px;line-height:1.6;color:${C.muted}">${d}</p>
        </td>
      </tr>`,
    )
    .join("");
  return `<p style="margin:32px 0 16px;font-family:${SERIF};font-size:20px;color:${C.ink}">${title}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`;
}

export const p = (html: string) =>
  `<p style="margin:0 0 16px;font-family:${SANS};font-size:16px;line-height:1.7;color:${C.ink}">${html}</p>`;

export const quote = (text: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px"><tr>
    <td style="border-left:3px solid ${C.orange};padding:4px 0 4px 18px;font-family:${SANS};font-size:14px;line-height:1.7;color:${C.muted};white-space:pre-wrap">${text}</td>
  </tr></table>`;

function signature() {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:32px 0 0;border-top:1px solid ${C.line};padding-top:24px;width:100%"><tr>
    <td width="64" style="vertical-align:middle;padding-top:24px">
      <div style="width:52px;height:52px;line-height:52px;border-radius:999px;background:${C.orange};color:#fff;text-align:center;font-family:${SERIF};font-size:20px">AD</div>
    </td>
    <td style="vertical-align:middle;padding-top:24px">
      <p style="margin:0;font-family:${SERIF};font-size:20px;font-style:italic;color:${C.ink}">Alisa D'Souza</p>
      <p style="margin:2px 0 0;font-family:${SANS};font-size:13px;color:${C.muted}">Founder | PR and Marketing Consultant, ALISA PR · Dubai</p>
    </td>
  </tr></table>`;
}

/* ── layout ────────────────────────────────────────────────── */

export function layout({ preheader, eyebrow, title, body, sign = true }: { preheader: string; eyebrow?: string; title: string; body: string; sign?: boolean }) {
  const link = (label: string, href: string) => `<a href="${href}" style="color:#f4d9c6;text-decoration:none">${label}</a>`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:${C.cream};-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(preheader)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream}">
    <tr><td align="center" style="padding:32px 14px">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px">

        <!-- header -->
        <tr><td style="background:${C.orange};background-image:linear-gradient(135deg,#ff7a2e 0%,${C.orange} 45%,${C.orangeDeep} 100%);border-radius:24px 24px 0 0;padding:34px 36px 30px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td>
              <p style="margin:0;font-family:${SERIF};font-size:26px;letter-spacing:7px;color:#ffffff">ALISA</p>
              <p style="margin:2px 0 0;font-family:${SANS};font-size:10px;letter-spacing:6px;color:#ffe3cf">— PR —</p>
            </td>
            <td align="right" style="font-family:${SANS};font-size:12px;color:#ffe3cf">Dubai · Worldwide</td>
          </tr></table>
          ${eyebrow ? `<p style="margin:34px 0 0;font-family:${SANS};font-size:11px;letter-spacing:2.5px;text-transform:uppercase;font-weight:700;color:#ffe3cf">${eyebrow}</p>` : ""}
          <h1 style="margin:${eyebrow ? "10px" : "34px"} 0 0;font-family:${SERIF};font-weight:normal;font-size:34px;line-height:1.15;color:#ffffff">${title}</h1>
        </td></tr>

        <!-- body -->
        <tr><td style="background:#ffffff;padding:36px;border-left:1px solid ${C.line};border-right:1px solid ${C.line}">
          ${body}
          ${sign ? signature() : ""}
        </td></tr>

        <!-- footer -->
        <tr><td style="background:${C.ink};border-radius:0 0 24px 24px;padding:28px 36px">
          <p style="margin:0;font-family:${SERIF};font-size:18px;color:#ffffff">Your story, <em style="color:#ff9a5c">heard around the world.</em></p>
          <p style="margin:14px 0 0;font-family:${SANS};font-size:13px;line-height:1.9;color:#cbbfb6">
            ${link("WhatsApp " + site.phone, site.whatsappPlain)} &nbsp;·&nbsp; ${link(site.email, "mailto:" + site.email)}<br>
            ${link("LinkedIn", site.social.linkedinAlisa)} &nbsp;·&nbsp; ${link("Instagram", site.social.instagram)} &nbsp;·&nbsp; ${link("alisapr.com", site.url)}
          </p>
          <p style="margin:16px 0 0;font-family:${SANS};font-size:11px;color:#8a7d74">${site.legalName} · Dubai, United Arab Emirates</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body></html>`;
}

/* ── client-facing emails ──────────────────────────────────── */

const first = (name: string) => esc(name.trim().split(/\s+/)[0] || "there");

export function contactThanksEmail(o: { name: string; services: string[]; message: string }) {
  const body =
    p(`Hi ${first(o.name)},`) +
    p(`Thank you for reaching out to ALISA PR. Your message is with me personally, and I'll reply within <strong>one business day</strong>, usually sooner.`) +
    detailsCard(
      [
        ["Interested in", esc(o.services.join(", ") || "General enquiry")],
        ["Reply expected", "Within 1 business day"],
      ],
      "Your enquiry",
    ) +
    `<p style="margin:0 0 8px;font-family:${SANS};font-size:13px;color:${C.muted}">Your message</p>` +
    quote(esc(o.message.length > 600 ? o.message.slice(0, 600) + "…" : o.message)) +
    p(`Want to talk sooner? Pick a time that suits you for a <strong>free 1-hour consultation</strong>, or message me on WhatsApp.`) +
    button("Book a free consultation", `${site.url}/book`) +
    button("WhatsApp Alisa", site.whatsappPlain, "outline") +
    steps("What happens next", [
      ["I review your brief", "I'll look at your brand, your market and the goals you've shared."],
      ["We talk", "A short call to understand what success looks like for you."],
      ["You get a clear plan", "A tailored proposal with scope, timeline and transparent fees."],
    ]);
  return {
    subject: `Thank you for contacting ALISA PR, ${o.name.trim().split(/\s+/)[0]}. Alisa will reply within 1 business day`,
    html: layout({ preheader: "Your message is with Alisa. Expect a personal reply within one business day.", eyebrow: "Message received", title: "Thank you for getting in touch.", body }),
    text: `Hi ${o.name},\n\nThank you for reaching out to ALISA PR. Your message is with Alisa personally, and she'll reply within one business day.\n\nWant to talk sooner? Book a free 1-hour call: ${site.url}/book\nWhatsApp: ${site.phone}\n\nAlisa D'Souza\nFounder & PR Consultant, ALISA PR`,
  };
}

export function bookingConfirmedEmail(o: { name: string; whenLocal: string; whenUAE: string; sameZone: boolean; meet?: string; service?: string }) {
  const body =
    p(`Hi ${first(o.name)},`) +
    p(`Thank you for booking time with me. Our call is confirmed, and I'm looking forward to hearing about your brand and what you'd like to achieve.`) +
    detailsCard(
      [
        ["Date & time", esc(o.whenLocal)],
        ["UAE time", o.sameZone ? "" : esc(o.whenUAE)],
        ["Duration", "1 hour"],
        ["Where", "Google Meet (video call)"],
        ["Topic", esc(o.service || "Free consultation")],
      ],
      "Your free consultation",
    ) +
    (o.meet ? button("Join Google Meet", o.meet) : "") +
    button("Reschedule", `mailto:${site.email}?subject=${encodeURIComponent("Reschedule my consultation")}`, "outline") +
    `<p style="margin:6px 0 0;font-family:${SANS};font-size:13px;color:${C.muted}">A Google Calendar invite has also been sent to this email address.</p>` +
    steps("To make the most of our hour together", [
      ["Think about your goal", "Awareness, a launch, leads, reputation or entering a new market. What would success look like?"],
      ["Bring any links", "Your website, social profiles, past coverage or a deck. Anything that helps me understand your story."],
      ["Ask me anything", "Budgets, timelines, media, search, ads. I'll give you honest, practical advice."],
    ]);
  return {
    html: layout({ preheader: `Confirmed for ${o.whenLocal}. Your Google Meet link is inside.`, eyebrow: "Booking confirmed", title: "See you soon. Your call is booked.", body }),
    text: `Hi ${o.name},\n\nYour free 1-hour consultation with Alisa D'Souza is confirmed.\n\nWhen: ${o.whenLocal}${o.sameZone ? "" : `\nUAE time: ${o.whenUAE}`}\nWhere: Google Meet${o.meet ? ` ${o.meet}` : ""}\n\nA calendar invite has also been sent to this email. Need to reschedule? Reply to this email or WhatsApp ${site.phone}.\n\nAlisa D'Souza\nFounder & PR Consultant, ALISA PR`,
  };
}

export function bookingReceivedEmail(o: { name: string; whenLocal: string; whenUAE: string; sameZone: boolean; service?: string }) {
  const body =
    p(`Hi ${first(o.name)},`) +
    p(`Thank you for requesting a call with me. I've received your preferred time and will confirm it shortly with a <strong>Google Meet invite</strong> sent to this email address.`) +
    detailsCard(
      [
        ["Requested time", esc(o.whenLocal)],
        ["UAE time", o.sameZone ? "" : esc(o.whenUAE)],
        ["Duration", "1 hour"],
        ["Topic", esc(o.service || "Free consultation")],
        ["Status", `<span style="color:${C.orangeDeep}">Awaiting confirmation</span>`],
      ],
      "Your request",
    ) +
    p(`If that time no longer works, or you'd like to share anything beforehand, just reply to this email or message me on WhatsApp.`) +
    button("WhatsApp Alisa", site.whatsappPlain) +
    button("Explore our services", `${site.url}/services`, "outline");
  return {
    html: layout({ preheader: `Requested for ${o.whenLocal}. Alisa will confirm with a Google Meet invite shortly.`, eyebrow: "Request received", title: "Thank you. Your request is in.", body }),
    text: `Hi ${o.name},\n\nThank you for requesting a call with Alisa D'Souza for ${o.whenLocal}${o.sameZone ? "" : ` (${o.whenUAE})`}. She'll confirm shortly with a Google Meet invite.\n\nWhatsApp: ${site.phone}\n\nAlisa D'Souza\nFounder & PR Consultant, ALISA PR`,
  };
}

/* ── internal (to Alisa) ───────────────────────────────────── */

export function internalEmail(o: { preheader: string; eyebrow: string; title: string; rows: [string, string][]; message?: string; actions?: string; note?: string }) {
  const body =
    (o.actions ? `<div style="margin:0 0 8px">${o.actions}</div>` : "") +
    (o.note ? `<p style="margin:0 0 8px;font-family:${SANS};font-size:13px;line-height:1.6;color:${C.muted}">${o.note}</p>` : "") +
    detailsCard(o.rows, "Details") +
    (o.message ? `<p style="margin:0 0 8px;font-family:${SANS};font-size:13px;color:${C.muted}">Message</p>` + quote(esc(o.message)) : "");
  return layout({ preheader: o.preheader, eyebrow: o.eyebrow, title: o.title, body, sign: false });
}
