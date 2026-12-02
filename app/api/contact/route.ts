import { NextResponse } from "next/server";
import { mailConfigured, sendMail } from "@/lib/mail";
import { button, contactThanksEmail, esc, internalEmail } from "@/lib/emails";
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

  const wa = phone ? `https://wa.me/${phone.replace(/[^0-9]/g, "")}` : "";
  const rows: [string, string][] = [
    ["Name", esc(name)],
    ["Email", `<a href="mailto:${esc(email)}" style="color:#b9430a">${esc(email)}</a>`],
    ["Phone / WhatsApp", phone ? `<a href="${wa}" style="color:#b9430a">${esc(phone)}</a>` : ""],
    ["Company", esc(company)],
    ["Services", esc(services.join(", "))],
  ];

  try {
    await sendMail({
      to: process.env.SMTP_USER || site.email,
      replyTo: email,
      subject: `[Website Enquiry] ${services.length ? services.join(", ") : "General enquiry"} | ${name}${company ? ` – ${company}` : ""}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\nServices: ${services.join(", ")}\n\nMessage:\n${message}`,
      html: internalEmail({
        preheader: `${name}${company ? ` (${company})` : ""}: ${message.slice(0, 90)}`,
        eyebrow: "New enquiry from the website",
        title: `${esc(name.split(" ")[0])} sent you a message`,
        actions:
          button("Reply now", `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Re: your enquiry to ALISA PR")}`) +
          (wa ? button("WhatsApp", wa, "outline") : ""),
        rows,
        message,
      }),
    });
    const thanks = contactThanksEmail({ name, services, message });
    await sendMail({ to: email, replyTo: site.email, subject: thanks.subject, text: thanks.text, html: thanks.html }).catch(() => {});
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact]", e);
    return NextResponse.json({ error: `Sorry, something went wrong. Please email ${site.email}.` }, { status: 500 });
  }
}
