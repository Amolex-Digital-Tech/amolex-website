"use client";

import { useState } from "react";
import { isValidContact, sendLead } from "@/lib/lead";
import { Icon } from "../Icon";

export function SubscribeForm() {
  const [v, setV] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidContact(v)) return setState("error");
    setState("sending");
    setState((await sendLead({ source: "Blog: weekly tip sign-up", phone: v })) ? "sent" : "error");
  }

  if (state === "sent")
    return <p className="row" style={{ fontSize: 18, color: "var(--green)", fontWeight: 700, gap: 8 }}><Icon name="check" size={20} /> You&apos;re in. See you next week.</p>;

  return (
    <form onSubmit={submit} style={{ width: "100%", maxWidth: 520 }}>
      <div style={{ display: "flex", gap: 8, background: "#fff", border: "1px solid var(--mint-line)", borderRadius: 999, padding: 6, boxShadow: "0 16px 40px -20px rgba(16,24,40,.25)" }}>
        <label htmlFor="bn-sub" className="sr-only">Phone or Telegram username</label>
        <input id="bn-sub" value={v} onChange={(e) => setV(e.target.value)} placeholder="Phone or Telegram username" style={{ flex: 1, minWidth: 0, border: 0, outline: 0, padding: "0 18px", background: "transparent", font: "inherit", fontSize: 16 }} />
        <button type="submit" className="btn btn-primary" style={{ minHeight: 48, boxShadow: "none" }} disabled={state === "sending"}>{state === "sending" ? "…" : "Subscribe"}</button>
      </div>
      {state === "error" && <p className="error" role="alert" style={{ marginTop: 8 }}>Add a phone number or Telegram username.</p>}
    </form>
  );
}
