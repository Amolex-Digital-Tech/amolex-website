"use client";

import { useState } from "react";
import { industries } from "@/lib/site";
import { isValidContact, sendLead } from "@/lib/lead";
import { Icon } from "../Icon";

const OUTCOME: Record<string, string> = {
  Education: "student inquiries",
  Healthcare: "appointments",
  Retail: "visits and orders",
  "Real estate": "property leads",
  Restaurants: "tables and orders",
  Services: "bookings",
};

const PLANS = [
  { id: "growth", name: "Growth", views: "2.5M", full: "2,500,000", dots: 250 },
  { id: "premium", name: "Premium", views: "8M", full: "8,000,000", dots: 800 },
] as const;

const Step = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <p className="row" style={{ gap: 10, fontWeight: 700, color: "var(--ink)", fontSize: 15 }}>
    <span style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--mint)", color: "var(--green)", fontSize: 13, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{n}</span>
    {children}
  </p>
);

export function ViewTargetBuilder() {
  const [industry, setIndustry] = useState(industries[0]);
  const [planId, setPlanId] = useState<(typeof PLANS)[number]["id"]>("growth");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "invalid" | "failed">("idle");
  const plan = PLANS.find((p) => p.id === planId)!;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidContact(phone)) return setState("invalid");
    setState("sending");
    const ok = await sendLead({ source: "Home: pick your number", phone, industry, plan: `${plan.name} (${plan.views} views)` });
    setState(ok ? "sent" : "failed");
  }

  return (
    <div className="row" style={{ gap: 20, alignItems: "stretch" }}>
      <div className="card card-flat pad" style={{ flex: "7 1 560px", display: "flex", flexDirection: "column", gap: 20, padding: 32 }}>
        <div className="between">
          <div>
            <p className="small" style={{ fontWeight: 600 }}>Your view target</p>
            <p style={{ fontSize: "clamp(44px, 6vw, 64px)", fontWeight: 800, color: "var(--ink)", lineHeight: 1, letterSpacing: "-.04em" }}>{plan.full}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p className="small" style={{ fontWeight: 600, color: "var(--green)" }}>{plan.name} plan</p>
            <p className="tiny">Each dot is 10,000 views</p>
          </div>
        </div>
        <div role="img" aria-label={`${plan.dots} of 800 dots filled: ${plan.views} views`} style={{ display: "grid", gridTemplateColumns: "repeat(40, minmax(0, 1fr))", gap: 4 }}>
          {Array.from({ length: 800 }, (_, i) => (
            <span key={i} style={{ aspectRatio: "1", borderRadius: "50%", background: i < plan.dots ? (i < 250 ? "var(--green)" : "var(--gold)") : "#e6ece7", transition: `background .35s ease ${Math.floor(i / 40) * 25}ms` }} />
          ))}
        </div>
        <div className="row small" style={{ gap: 20, borderTop: "1px solid var(--line)", paddingTop: 16 }}>
          <span className="row" style={{ gap: 8 }}><span style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--green)" }} /> Growth: 2.5M views</span>
          <span className="row" style={{ gap: 8 }}><span style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--gold)" }} /> Extra with Premium: 5.5M views</span>
          <span style={{ marginLeft: "auto", color: "var(--ink)", fontWeight: 600 }}>Addis Ababa: 4.6 to 6 million people</span>
        </div>
      </div>

      <div className="card form-card" style={{ flex: "5 1 380px", padding: 32, display: "flex", flexDirection: "column", gap: 22 }}>
        {state === "sent" ? (
          <div className="stack" style={{ gap: 16, padding: "24px 0" }}>
            <span className="tile tile-green" style={{ width: 64, height: 64, borderRadius: "50%" }}><Icon name="check" size={30} /></span>
            <p style={{ fontSize: 32, fontWeight: 800, color: "var(--ink)", lineHeight: 1.1 }}>Your {plan.views} views plan is on its way.</p>
            <p>The Amolex team will contact you with a plan for more {OUTCOME[industry]}. Prefer to talk now? Call <a href="tel:+251987199362" style={{ fontWeight: 700, color: "inherit" }}>+251 987 199 362</a>.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="stack" style={{ gap: 22 }}>
            <div className="stack" style={{ gap: 12 }}>
              <Step n={1}>What do you sell?</Step>
              <div className="row" style={{ gap: 8 }}>
                {industries.map((i) => (
                  <button key={i} type="button" className={`chip${i === industry ? " on" : ""}`} aria-pressed={i === industry} onClick={() => setIndustry(i)} style={{ minHeight: 40, fontSize: 14 }}>{i}</button>
                ))}
              </div>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <Step n={2}>Choose your target</Step>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
                {PLANS.map((p) => {
                  const on = p.id === planId;
                  return (
                    <button key={p.id} type="button" aria-pressed={on} onClick={() => setPlanId(p.id)} style={{ textAlign: "left", padding: 16, borderRadius: 16, cursor: "pointer", border: `1.5px solid ${on ? "var(--green)" : "#e3e9e5"}`, background: on ? "var(--mint)" : "#fafbfa" }}>
                      <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: on ? "var(--green)" : "var(--muted)" }}>{p.name}</span>
                      <span style={{ display: "block", fontSize: 30, fontWeight: 800, color: on ? "var(--green)" : "var(--ink)", letterSpacing: "-.03em" }}>{p.views}</span>
                      <span style={{ display: "block", fontSize: 12, color: "var(--muted)" }}>views we commit to</span>
                    </button>
                  );
                })}
              </div>
              <p className="tiny">Not sure? Your budget sets the target and we&apos;ll match it.</p>
            </div>
            <div className="stack" style={{ gap: 10 }}>
              <Step n={3}>Where do we send your plan?</Step>
              <label htmlFor="ld-phone" className="sr-only">Phone or Telegram</label>
              <input id="ld-phone" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone or Telegram, e.g. 09…" autoComplete="tel" />
              {state === "invalid" && <p className="error" role="alert">Add a phone number or Telegram username so we can reach you.</p>}
              {state === "failed" && <p className="error" role="alert">Something went wrong. Please call us on <a href="tel:+251987199362" style={{ fontWeight: 700, color: "inherit" }}>+251 987 199 362</a>.</p>}
              <button type="submit" className="btn btn-primary btn-lg" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : `Lock in ${plan.views} views for my business`} <Icon name="arrow" size={18} />
              </button>
              <p className="tiny center">Goal: more {OUTCOME[industry]} · No obligation</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
