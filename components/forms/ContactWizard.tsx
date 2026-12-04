"use client";

import { useState } from "react";
import { isValidContact, sendLead } from "@/lib/lead";
import { site } from "@/lib/site";
import { Icon } from "../Icon";

const NEEDS = ["More customers", "A website", "A mobile app", "Branding", "Selling online", "Not sure yet"];
const PLANS = [
  { id: "growth", name: "Growth plan", sub: "A steady presence across Addis", views: "2.5M" },
  { id: "premium", name: "Premium plan", sub: "Maximum presence across the city", views: "8M" },
  { id: "help", name: "Help me choose", sub: "We will match it to your budget", views: "?" },
];
const METHODS = ["Phone call", "Telegram", "Email"];
const TITLES = ["What do you need help with?", "How big do you want to go?", "Where can we reach you?"];

export function ContactWizard() {
  const [step, setStep] = useState(1);
  const [need, setNeed] = useState(NEEDS[0]);
  const [plan, setPlan] = useState("help");
  const [method, setMethod] = useState(METHODS[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [biz, setBiz] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "invalid" | "failed">("idle");
  const p = PLANS.find((x) => x.id === plan)!;
  const planLabel = p.id === "help" ? "Help me choose" : `${p.name} (${p.views} views)`;

  async function next(e: React.FormEvent) {
    e.preventDefault();
    if (step < 3) return setStep(step + 1);
    if (!isValidContact(phone)) return setState("invalid");
    setState("sending");
    const ok = await sendLead({ source: "Contact page", name, phone, business: biz, need, plan: planLabel, method });
    setState(ok ? "sent" : "failed");
  }

  if (state === "sent") {
    return (
      <div className="stack" style={{ gap: 18 }}>
        <span className="tile tile-green" style={{ width: 64, height: 64, borderRadius: "50%" }}><Icon name="check" size={30} /></span>
        <p style={{ fontSize: 32, fontWeight: 800, color: "var(--ink)", lineHeight: 1.1, letterSpacing: "-.02em" }}>Thanks, {name.trim().split(" ")[0] || "there"}. We&apos;ve got it.</p>
        <div className="stack" style={{ background: "var(--grey)", borderRadius: 16, padding: "18px 20px", gap: 8, fontSize: 15 }}>
          {[["You need", need], ["Target", planLabel], ["We'll reach you by", method]].map(([a, b]) => (
            <p key={a} className="between" style={{ alignItems: "center", gap: 12 }}><span>{a}</span><b style={{ color: "var(--ink)" }}>{b}</b></p>
          ))}
        </div>
        <p>The Amolex team will contact you to talk through your goal. Want to talk now? Call <a href={`tel:${site.phoneMain}`} style={{ fontWeight: 700, color: "inherit" }}>{site.phones[0]}</a>.</p>
      </div>
    );
  }

  return (
    <form onSubmit={next} className="stack" style={{ gap: 24 }}>
      <div className="stack" style={{ gap: 10 }}>
        <div className="between" style={{ alignItems: "center" }}>
          <p style={{ fontWeight: 800, color: "var(--ink)", fontSize: 20 }}>Get your growth plan</p>
          <p className="small" style={{ fontWeight: 600 }}>Step {step} of 3</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }}>
          {[1, 2, 3].map((n) => <span key={n} style={{ height: 6, borderRadius: 9, background: step >= n ? "var(--green)" : "#e3e9e5" }} />)}
        </div>
      </div>

      <p style={{ fontSize: 26, fontWeight: 800, color: "var(--ink)", letterSpacing: "-.02em" }}>{TITLES[step - 1]}</p>

      {step === 1 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
          {NEEDS.map((n) => (
            <button key={n} type="button" className={`chip${n === need ? " on" : ""}`} aria-pressed={n === need} onClick={() => setNeed(n)} style={{ minHeight: 64, borderRadius: 16, textAlign: "left", fontWeight: 700, fontSize: 16 }}>{n}</button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="stack" style={{ gap: 10 }}>
          {PLANS.map((x) => {
            const on = x.id === plan;
            return (
              <button key={x.id} type="button" aria-pressed={on} onClick={() => setPlan(x.id)} className="between" style={{ minHeight: 72, padding: "0 20px", borderRadius: 16, border: `1.5px solid ${on ? "var(--green)" : "var(--line-2)"}`, background: on ? "var(--mint)" : "#fff", cursor: "pointer", alignItems: "center", textAlign: "left", flexWrap: "nowrap" }}>
                <span><span style={{ display: "block", fontSize: 17, fontWeight: 800, color: "var(--ink)" }}>{x.name}</span><span style={{ display: "block", fontSize: 14, color: "var(--text)" }}>{x.sub}</span></span>
                <span style={{ fontSize: 26, fontWeight: 800, color: "var(--green)" }}>{x.views}</span>
              </button>
            );
          })}
        </div>
      )}

      {step === 3 && (
        <div className="stack" style={{ gap: 14 }}>
          <label className="field" htmlFor="ct-name">Your name<input id="ct-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Abebe Kebede" autoComplete="name" /></label>
          <label className="field" htmlFor="ct-phone">Phone or Telegram<input id="ct-phone" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09…" autoComplete="tel" /></label>
          <label className="field" htmlFor="ct-biz">Business name (optional)<input id="ct-biz" className="input" value={biz} onChange={(e) => setBiz(e.target.value)} placeholder="Your company" autoComplete="organization" /></label>
          <p className="field">Best way to reach you</p>
          <div className="row" style={{ gap: 8 }}>
            {METHODS.map((m) => <button key={m} type="button" className={`chip${m === method ? " on" : ""}`} aria-pressed={m === method} onClick={() => setMethod(m)}>{m}</button>)}
          </div>
          {state === "invalid" && <p className="error" role="alert">Add your phone number or Telegram username so we can reach you.</p>}
          {state === "failed" && <p className="error" role="alert">Something went wrong. Please call us on <a href={`tel:${site.phoneMain}`} style={{ fontWeight: 700, color: "inherit" }}>{site.phones[0]}</a>.</p>}
        </div>
      )}

      <div className="row" style={{ gap: 10, flexWrap: "nowrap" }}>
        {step > 1 && <button type="button" className="btn btn-outline" onClick={() => setStep(step - 1)} style={{ minHeight: 56 }}>Back</button>}
        <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1, minHeight: 56 }} disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : step < 3 ? "Next" : "Get my growth plan"} <Icon name="arrow" size={18} />
        </button>
      </div>
      <p className="tiny center">Takes under a minute · Your details are only used to contact you</p>
    </form>
  );
}
