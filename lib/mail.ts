import nodemailer from "nodemailer";

// Gmail / Google Workspace SMTP (fixed). Only SMTP_USER and SMTP_PASS (app password) come from .env.
const SMTP_HOST = "smtp.gmail.com";
const SMTP_PORT = 465;
const SMTP_SECURE = true;

export const mailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;
function getTransport() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_SECURE,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

export async function sendMail(opts: { to: string; subject: string; html: string; text: string; replyTo?: string }) {
  return getTransport().sendMail({ from: process.env.MAIL_FROM || process.env.SMTP_USER, ...opts });
}

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Simple branded HTML wrapper for transactional emails. */
export function emailTemplate(title: string, bodyHtml: string) {
  return `<!doctype html><html><body style="margin:0;background:#fff7f0;font-family:Arial,Helvetica,sans-serif;color:#16120f">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px"><tr><td align="center">
  <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #f1e2d6">
    <tr><td style="background:#ec5b13;padding:26px 32px;color:#fff;font-size:13px;letter-spacing:4px;font-weight:bold">ALISA&nbsp;PR</td></tr>
    <tr><td style="padding:32px">
      <h1 style="margin:0 0 16px;font-family:Georgia,serif;font-size:26px;font-weight:normal">${title}</h1>
      ${bodyHtml}
    </td></tr>
    <tr><td style="padding:20px 32px;background:#16120f;color:#cbbfb6;font-size:12px">ALISA PR · Dubai, UAE · +971 50 785 8298 · alisapr.com</td></tr>
  </table></td></tr></table></body></html>`;
}
