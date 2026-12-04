"use client";

import { useState } from "react";
import { isValidContact, sendLead } from "@/lib/lead";

export function CallbackForm() {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidContact(phone)) return setState("error");
    setState("sending");
    setState((await sendLead({ source: "Footer call-back", phone })) ? "sent" : "error");
  }

  if (state === "sent") return <p style={{ color: "#fff", fontWeight: 700 }}>Thanks! We&apos;ll call you back soon.</p>;

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 8, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 999, padding: 6 }}>
      <label htmlFor="ft-contact" className="sr-only">Phone or Telegram username</label>
      <input id="ft-contact" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone or Telegram username" style={{ flex: 1, minWidth: 0, background: "transparent", border: 0, outline: 0, color: "#fff", padding: "0 16px", font: "inherit", fontSize: 15 }} />
      <button type="submit" className="btn btn-gold" style={{ minHeight: 44, padding: "0 20px", fontSize: 15 }} disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Call me back"}
      </button>
    </form>
  );
}
