import { NextResponse } from "next/server";
import { emailTemplate, esc, mailConfigured, sendMail } from "@/lib/mail";
import { clean, clientIp, isEmail, rateLimit } from "@/lib/rate";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!rateLimit("contact:" + clientIp(req), 5)) return NextResponse.json({ error: "Too many messages. Please try again shortly." }, { status: 429 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (clean(b.company_website)) return NextResponse.json({ ok: true }); // honeypot

  const name = clean(b.name, 120);
  const email = clean(b.email, 200);
  const phone = clean(b.phone, 40);
  const company = clean(b.company, 160);
  const services = Array.isArray(b.services) ? b.services.map((s) => clean(s, 80)).filter(Boolean).slice(0, 12) : [];
  const message = clean(b.message, 4000);

  if (!name || !isEmail(email) || !message) return NextResponse.json({ error: "Please add your name, a valid email and your message." }, { status: 400 });
  if (!mailConfigured()) {
    console.error("[contact] SMTP not configured");
    return NextResponse.json({ error: `Sorry, the form isn't connected yet. Please email ${site.email} or WhatsApp ${site.phone}.` }, { status: 503 });
  }

  const rows = [["Name", name], ["Email", email], ["Phone", phone], ["Company", company], ["Services", services.join(", ")]].filter(([, v]) => v);
  const table = rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6e6058">${k}</td><td style="padding:6px 0"><strong>${esc(v)}</strong></td></tr>`).join("");

  try {
    await sendMail({
      to: process.env.SMTP_USER || site.email,
      replyTo: email,
      subject: `New enquiry: ${name}${company ? ` (${company})` : ""}${services.length ? ` · ${services[0]}` : ""}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nMessage:\n${message}`,
      html: emailTemplate("New website enquiry", `<table>${table}</table><p style="margin-top:20px;white-space:pre-wrap;background:#fff7f0;padding:16px;border-radius:12px">${esc(message)}</p>`),
    });
    await sendMail({
      to: email, replyTo: site.email,
      subject: "Thanks for getting in touch · ALISA PR",
      text: `Hi ${name},\n\nThank you for reaching out. Alisa will personally reply within one business day.\n\nIf it's urgent, WhatsApp ${site.phone}.\n\nALISA PR`,
      html: emailTemplate("Thank you for reaching out", `<p>Hi ${esc(name)},</p><p>Thanks for your message. Alisa will personally get back to you within one business day.</p><p>Want to talk sooner? <a href="${site.url}/book" style="color:#ec5b13">Book a free 30-minute call</a> or WhatsApp <strong>${site.phone}</strong>.</p>`),
    }).catch(() => {});
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact]", e);
    return NextResponse.json({ error: `Sorry, something went wrong. Please email ${site.email}.` }, { status: 500 });
  }
}
