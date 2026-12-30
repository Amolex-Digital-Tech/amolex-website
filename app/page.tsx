import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon, Tile } from "@/components/Icon";
import { Receipt } from "@/components/Receipt";
import { LogoMarquee, Statement, StickyBar, Testimonials } from "@/components/Sections";
import { ViewTargetBuilder } from "@/components/forms/ViewTargetBuilder";
import { CountUp } from "@/components/CountUp";
import { projects } from "@/lib/site";
import { serviceHref } from "@/lib/serviceDetails";

export const metadata: Metadata = {
  title: { absolute: "Digital Marketing Agency in Addis Ababa | Amolex Digital Tech" },
  description: "Amolex Digital Tech is a digital marketing agency in Addis Ababa. We agree a view target before we start and report on it every month. Call +251 987 199 362.",
  // Canonical for the home page only; not set in the layout so other pages can't inherit it.
  alternates: { canonical: "/" },
};

const homeServices = [
  { icon: "megaphone", name: "Digital Marketing", line: "Data-driven strategies that increase visibility, engagement and growth.", big: true },
  { icon: "globe", name: "Web Development", line: "Fast, modern and scalable websites built around your brand." },
  { icon: "phoneApp", name: "Mobile Apps", line: "Custom Android and iOS apps with a seamless experience." },
  { icon: "star", name: "Branding", line: "Identity and visual systems customers remember." },
  { icon: "cart", name: "E-Commerce", line: "Secure online stores built for smooth shopping." },
  { icon: "cpu", name: "AI Automation", line: "Intelligent automation for efficiency and decisions." },
];

const faqs = [
  { q: "What if you don't hit the number?", a: "The target is agreed with you before we start and reported every month, so you always see exactly where it stands. Ask us how we handle a shortfall in your plan." },
  { q: "How is my plan priced?", a: "Your budget sets your target. We match the plan to your business and agree the number before we start." },
  { q: "Can you also build my website or app?", a: "Yes. Marketing, software, apps, AI and e-commerce are under one roof." },
  { q: "How will I see results?", a: "A monthly report and a 3-month summary showing reach, inquiries and outcomes, in plain language." },
];

export default function Home() {
  const maryland = projects.find((p) => p.client.startsWith("Maryland"))!;
  const birhan = projects.find((p) => p.client.startsWith("Birhan"))!;
  return (
    <>
      <section id="builder" className="hero home-hero" style={{ paddingBottom: 72, borderBottom: "1px solid #eef1ee" }}>
        <div className="mesh" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /><span className="blob b3" /></div>
        <div className="container stack" style={{ gap: 48, position: "relative" }}>
          <div className="home-hero-grid">
            <div className="stack" style={{ gap: 22 }}>
              <span className="pill glass-pill"><span className="dot pulse" /> Result-based digital agency in Addis Ababa</span>
              <h1 className="home-h1 home-h1-bold">
                <span className="h-old">Stop paying for <s>posts</s>.</span>
                <span className="h-new">Start paying for <em>results</em> you can&nbsp;count.</span>
              </h1>
              <p className="lead" style={{ fontSize: 20, maxWidth: 560 }}>A digital marketing agency in Addis Ababa that agrees a view target with you before we start, then answers for hitting it.</p>
            </div>

            <div className="proof-stage" aria-label="Maryland International College: 2.46 million views in 7 days">
              <span className="ring r1" aria-hidden="true" />
              <span className="ring r2" aria-hidden="true" />
              <div className="proof-card glass">
                <div className="row" style={{ gap: 12, flexWrap: "nowrap" }}>
                  <span className="proof-logo"><Image src="/logos/maryland.png" alt="" width={48} height={48} style={{ objectFit: "contain" }} /></span>
                  <p style={{ fontWeight: 700, color: "var(--ink)", lineHeight: 1.25 }}>Maryland International College</p>
                </div>
                <p className="proof-num"><CountUp to={2.46} decimals={2} suffix="M" /></p>
                <p className="proof-label">views in 7 days</p>
              </div>
            </div>
          </div>
          <ViewTargetBuilder />
        </div>
      </section>

      <LogoMarquee />

      <Statement before="Agencies sell you" struck="posts." after="We sell you" highlight="2,500,000 views." />

      <section className="section" style={{ paddingTop: 0, paddingBottom: 112 }}>
        <div className="container stack" style={{ gap: 40 }}>
          <div className="between">
            <div className="stack" style={{ gap: 14 }}>
              <span className="pill">Proof</span>
              <h2 className="h2">Don&apos;t trust us. Read the receipts.</h2>
            </div>
            <Link href="/portfolio" className="btn btn-outline">All projects <Icon name="arrow" size={18} /></Link>
          </div>
          <div className="row" style={{ gap: 24, alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 280px" }}><Receipt p={maryland} rotate={-1.5} link={false} /></div>
            <div style={{ flex: "1 1 280px" }}><Receipt p={birhan} rotate={1.2} link={false} /></div>
            <div className="stack" style={{ flex: "1.3 1 420px", gap: 14 }}>
              <div className="card" style={{ aspectRatio: "16 / 9", borderRadius: 24, overflow: "hidden", border: 0 }}>
                <video src="/media/amolex-ad.mp4" poster="/media/amolex-ad-poster.jpg" controls playsInline preload="metadata" aria-label="Amolex Digital Tech 20-second video" style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }} />
              </div>
              <p style={{ fontWeight: 700, color: "var(--ink)", fontSize: 18 }}>See Amolex in action <span style={{ fontWeight: 500, color: "var(--text)" }}>· 20 seconds</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-grey">
        <div className="container stack" style={{ gap: 48 }}>
          <div className="between">
            <h2 className="h2" style={{ maxWidth: 720 }}>One team for everything that brings you customers</h2>
            <Link href="/services" className="btn btn-outline">All services <Icon name="arrow" size={18} /></Link>
          </div>
          <div className="bento" style={{ gap: 16 }}>
            {homeServices.map((s, i) => (
              <Link key={s.name} href={serviceHref(s.name)} className={`card stack${s.big ? " card-mint" : ""}`} style={{ gridColumn: `span ${s.big ? 6 : i < 3 ? 3 : 4}`, gridRow: s.big ? "span 2" : undefined, textDecoration: "none", padding: s.big ? 36 : 26, gap: 10 }}>
                <Tile name={s.icon} tone={s.big ? "white" : "green"} />
                <span style={{ fontSize: s.big ? 40 : 21, fontWeight: 800, color: "var(--ink)", letterSpacing: "-.02em", lineHeight: 1.12, marginTop: s.big ? "auto" : 6 }}>{s.name}</span>
                <span style={{ fontSize: s.big ? 16 : 15 }}>{s.line}</span>
                <span className="row" style={{ gap: 6, color: "var(--green)", fontWeight: 700, fontSize: 15, marginTop: s.big ? 0 : "auto" }}>Learn more <Icon name="arrow" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="section">
        <div className="container bento" style={{ gap: 40 }}>
          <div className="span-5">
            <span className="pill">Before you ask</span>
            <h2 className="h2" style={{ marginTop: 14, fontSize: 44 }}>The four questions everyone asks</h2>
          </div>
          <div className="span-7 stack" style={{ gap: 10 }}>
            {faqs.map((f, i) => (
              <details key={f.q} className="card" open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 5vw 96px" }}>
        <div className="container banner row" style={{ gap: 40, justifyContent: "space-between", padding: "72px clamp(28px, 5vw, 72px)" }}>
          <div style={{ flex: "1 1 520px" }}>
            <p style={{ fontSize: "clamp(40px, 6vw, 84px)", fontWeight: 800, lineHeight: 0.98, letterSpacing: "-.045em", color: "var(--ink)" }}>Your competitors are already being seen.</p>
            <p style={{ fontSize: 19, marginTop: 18 }}>Set your target and we&apos;ll show you how we&apos;ll hit it.</p>
          </div>
          <a href="#builder" className="btn btn-primary btn-lg" style={{ minHeight: 64 }}>Set my target <Icon name="arrow" size={20} /></a>
        </div>
      </section>

      <StickyBar text="Ready to be seen across Addis Ababa?" cta="Set my target" href="/#builder" />
    </>
  );
}
