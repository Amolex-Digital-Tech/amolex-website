import { NextResponse } from "next/server";

// Receives every form on the site and passes each lead on to the team:
//  - by email through Resend, when RESEND_API_KEY is set
//  - to a Telegram chat, when TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are set
// Both can be on at once. With neither set, the lead is only logged.

const FIELDS: [string, string][] = [
  ["source", "Form"],
  ["name", "Name"],
  ["phone", "Phone / Telegram"],
  ["business", "Business"],
  ["industry", "Industry"],
  ["need", "Needs"],
  ["plan", "Plan"],
  ["method", "Contact by"],
  ["services", "Services"],
];

const clean = (v: unknown) => String(Array.isArray(v) ? v.join(", ") : v ?? "").replace(/[<>]/g, "").slice(0, 300).trim();
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function emailHtml(lines: string[][], phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  const callable = digits.length >= 7;
  const rows = lines
    .map(([l, v]) => `<tr><td style="padding:10px 0;color:#5b6b64;width:150px;vertical-align:top">${esc(l)}</td><td style="padding:10px 0;color:#0b1f17;font-weight:600">${esc(v)}</td></tr>`)
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#f4f7f5;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f5;padding:32px 12px"><tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
      <tr><td style="background:#0a2e22;padding:22px 28px;color:#ffffff;font-size:18px;font-weight:700">New lead from your website</td></tr>
      <tr><td style="padding:20px 28px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;border-collapse:collapse">${rows}</table></td></tr>
      ${callable ? `<tr><td style="padding:8px 28px 28px"><a href="tel:${esc(digits)}" style="display:inline-block;background:#0e4d36;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px">Call ${esc(phone)}</a></td></tr>` : ""}
      <tr><td style="padding:16px 28px;background:#f4f7f5;color:#8a9892;font-size:12px">Sent automatically by amolexdigitaltech.com</td></tr>
    </table>
  </td></tr></table></body></html>`;
}

async function sendEmail(lines: string[][], text: string, phone: string, source: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null; // email not set up
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_EMAIL_FROM || "Amolex Website <onboarding@resend.dev>",
      to: (process.env.LEAD_EMAIL_TO || "contact@amolexdigitaltech.com").split(",").map((s) => s.trim()).filter(Boolean),
      subject: `New lead: ${phone}${source ? ` (${source})` : ""}`,
      html: emailHtml(lines, phone),
      text,
    }),
  });
  if (!res.ok) console.error("Resend send failed", res.status, await res.text().catch(() => ""));
  return res.ok;
}

async function sendTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return null; // Telegram not set up
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text }),
  });
  if (!res.ok) console.error("Telegram send failed", res.status);
  return res.ok;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const phone = clean(body.phone);
  if (phone.length < 5) {
    return NextResponse.json({ ok: false, error: "Phone or Telegram is required" }, { status: 400 });
  }

  const lines = FIELDS.map(([key, label]) => [label, clean(body[key])]).filter(([, v]) => v);
  const text = ["New lead from amolexdigitaltech.com", ...lines.map(([l, v]) => `${l}: ${v}`)].join("\n");

  const results = await Promise.all([
    sendEmail(lines, text, phone, clean(body.source)).catch((e) => (console.error("Resend error", e), false)),
    sendTelegram(text).catch((e) => (console.error("Telegram error", e), false)),
  ]);
  const tried = results.filter((r) => r !== null);

  if (tried.length === 0) {
    console.log(text); // nothing set up yet
  } else if (!tried.some(Boolean)) {
    return NextResponse.json({ ok: false }, { status: 502 }); // every channel failed
  }
  return NextResponse.json({ ok: true });
}
