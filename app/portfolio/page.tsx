import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { LogoGrid, Statement, StickyBar, Testimonials } from "@/components/Sections";
import { RequestCallForm } from "@/components/forms/RequestCallForm";
import { clients, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marketing, Web & Branding Projects",
  description: "Results from our marketing, web, video and branding projects for Maryland International College, Birhan Ethiopia Clinic, Hibir Dental and more.",
  alternates: { canonical: "/portfolio" },
};

export default function Portfolio() {
  return (
    <>
      <section className="hero bg-soft" style={{ borderBottom: "1px solid #eef1ee", paddingBottom: 72 }}>
        <div className="container split">
          <div className="stack" style={{ flex: "7 1 520px", gap: 20 }}>
            <span className="pill"><span className="dot" /> Portfolio</span>
            <h1 className="h1">Real businesses. <span className="accent">Real numbers.</span></h1>
            <p className="lead">Digital marketing, video, websites and branding for businesses in Addis Ababa. Every project ends with a result you can count. Here are the receipts.</p>
            <div className="row"><a href="#work" className="btn btn-primary">See the receipts <Icon name="arrow" size={18} /></a><a href="#talk" className="btn btn-outline">Get results like these</a></div>
          </div>
          <div style={{ flex: "5 1 380px", position: "relative", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
            <div className="card card-mint" style={{ padding: 26 }}><p className="stat-num" style={{ color: "var(--green)" }}>{stats.projects}</p><p style={{ marginTop: 6 }}>projects completed</p></div>
            <div className="card" style={{ padding: 26, transform: "translateY(28px)" }}><p className="stat-num">3.5M+</p><p style={{ marginTop: 6 }}>views in 3 months</p></div>
            <div className="card" style={{ padding: 26 }}><p className="stat-num">{clients.length}</p><p style={{ marginTop: 6 }}>client brands</p></div>
            <div className="card card-sand" style={{ padding: 26, transform: "translateY(28px)" }}><p className="stat-num">{stats.satisfaction}</p><p style={{ marginTop: 6 }}>client satisfaction</p></div>
            <span className="pill pill-gold" style={{ position: "absolute", top: -18, right: 18, transform: "rotate(5deg)", fontWeight: 800, boxShadow: "0 10px 24px -12px rgba(16,24,40,.4)" }}>Real numbers</span>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ borderBottom: "1px solid #eef1ee" }}>
        <div className="container stack" style={{ gap: 24 }}>
          <p className="center" style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>Trusted by Addis businesses</p>
          <LogoGrid />
        </div>
      </section>

      <Statement before="Others show you" struck="pretty pictures." after="We show you" highlight="numbers." />

      <section id="work" style={{ padding: "0 5vw 112px" }}>
        <PortfolioGrid />
      </section>

      <Testimonials />

      <section id="talk" style={{ padding: "112px 5vw 96px" }}>
        <div className="container banner row" style={{ gap: 48 }}>
          <div style={{ flex: "1 1 420px" }}>
            <p style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 800, lineHeight: 0.98, letterSpacing: "-.045em", color: "var(--ink)" }}>Your business could be the next receipt.</p>
            <p style={{ fontSize: 18, marginTop: 18 }}>Tell us what you sell. We&apos;ll call you with ideas for your business.</p>
          </div>
          <div className="card form-card" style={{ flex: "1 1 380px", padding: 32 }}><RequestCallForm source="Portfolio: results like these" askIndustry /></div>
        </div>
      </section>

      <StickyBar text="Want results like these?" cta="Request a call" href="/portfolio#talk" />
    </>
  );
}
