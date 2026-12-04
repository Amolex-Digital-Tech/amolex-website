"use client";

import { useState } from "react";
import { industries } from "@/lib/site";
import { isValidContact, sendLead } from "@/lib/lead";
import { Icon } from "../Icon";

// Name + phone form, optionally with "What do you sell?" chips.
export function RequestCallForm({ source, askIndustry = false }: { source: string; askIndustry?: boolean }) {
  const [industry, setIndustry] = useState(industries[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "invalid" | "failed">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidContact(phone)) return setState("invalid");
    setState("sending");
    const ok = await sendLead({ source, name, phone, industry: askIndustry ? industry : undefined });
    setState(ok ? "sent" : "failed");
  }

  if (state === "sent") {
    const first = name.trim().split(" ")[0] || "there";
    return (
      <div className="stack" style={{ gap: 14 }}>
        <span className="tile tile-green" style={{ width: 56, height: 56, borderRadius: "50%" }}><Icon name="check" size={26} /></span>
        <p style={{ fontSize: 26, fontWeight: 800, color: "var(--ink)", lineHeight: 1.15 }}>Thanks, {first}.</p>
        <p>{askIndustry ? `We'll call you with ideas for your ${industry.toLowerCase()} business.` : "We'll call you soon."}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="stack" style={{ gap: 14 }}>
      {askIndustry && (
        <>
          <p className="field">What do you sell?</p>
          <div className="row" style={{ gap: 8 }}>
            {industries.map((i) => (
              <button key={i} type="button" className={`chip${i === industry ? " on" : ""}`} aria-pressed={i === industry} onClick={() => setIndustry(i)} style={{ minHeight: 40, fontSize: 14 }}>
                {i}
              </button>
            ))}
          </div>
        </>
      )}
      <label className="field" htmlFor={`${source}-name`}>
        Your name
        <input id={`${source}-name`} className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Abebe Kebede" autoComplete="name" />
      </label>
      <label className="field" htmlFor={`${source}-phone`}>
        Phone or Telegram
        <input id={`${source}-phone`} className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09…" autoComplete="tel" />
      </label>
      {state === "invalid" && <p className="error" role="alert">Add a phone number or Telegram username so we can reach you.</p>}
      {state === "failed" && <p className="error" role="alert">Something went wrong. Please call us on <a href="tel:+251987199362" style={{ fontWeight: 700, color: "inherit" }}>+251 987 199 362</a>.</p>}
      <button type="submit" className="btn btn-primary btn-lg" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Request a call"} <Icon name="arrow" size={18} />
      </button>
      <p className="tiny center">Or call <a href="tel:+251987199362" style={{ fontWeight: 700, color: "inherit" }}>+251 987 199 362</a></p>
    </form>
  );
}
