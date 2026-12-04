import { NextResponse } from "next/server";

// Receives every form on the site. If TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID
// are set, each lead is posted to that Telegram chat. Otherwise it is logged.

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

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text }),
    });
    if (!res.ok) {
      console.error("Telegram send failed", res.status);
      return NextResponse.json({ ok: false }, { status: 502 });
    }
  } else {
    console.log(text);
  }

  return NextResponse.json({ ok: true });
}
