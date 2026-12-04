import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SubscribeForm } from "@/components/forms/SubscribeForm";
import { posts } from "@/lib/site";
import { hasArticle } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Insights: Practical Growth Advice for Businesses in Addis Ababa",
  description: "Short, practical guides on getting more customers in Addis Ababa: marketing strategy, lead generation, branding and choosing a digital marketing company.",
  alternates: { canonical: "/blog" },
};

const BARS = [
  { h: "100%", bg: "#dce8e0", fg: "var(--ink)", icon: "eye", n: 1 },
  { h: "78%", bg: "#a9c9b7", fg: "var(--ink)", icon: "search", n: 2 },
  { h: "58%", bg: "#4f876a", fg: "#fff", icon: "msg", n: 3 },
  { h: "42%", bg: "#0e4d36", fg: "#fff", icon: "refresh", n: 4 },
];

export default function Blog() {
  const [featured, ...rest] = posts;
  return (
    <>
      <section className="hero hero-bg" style={{ borderBottom: 0, paddingBottom: 64 }}>
        <div className="container between" style={{ gap: 32 }}>
          <div className="stack" style={{ flex: "1 1 600px", gap: 18 }}>
            <span className="pill"><Icon name="book" size={16} /> Amolex Insights</span>
            <h1 style={{ fontSize: "clamp(64px, 10vw, 136px)", lineHeight: 0.9, letterSpacing: "-.055em" }}>Grow <span className="accent">smarter.</span></h1>
            <p className="lead" style={{ fontSize: 20 }}>Short, practical guides on getting more customers in Addis Ababa.</p>
          </div>
          <div className="row" style={{ flex: "0 1 420px", gap: 8 }}>
            {["All", "Strategy", "Lead generation", "Branding", "Digital marketing"].map((c, i) => (
              <span key={c} className={`chip${i === 0 ? " on" : ""}`} style={{ display: "inline-flex", alignItems: "center", minHeight: 38, fontSize: 14, cursor: "default" }}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "24px 5vw 96px", background: "var(--bg)" }}>
        <Link href={`/blog/${featured.slug}`} className="card container row" style={{ overflow: "hidden", textDecoration: "none", borderRadius: 32, gap: 0, alignItems: "stretch" }}>
          <div className="stack" style={{ flex: "1 1 480px", padding: "clamp(32px, 5vw, 56px)", gap: 20, justifyContent: "space-between" }}>
            <div className="row" style={{ gap: 10 }}><span className="pill pill-gold">Featured</span><span className="pill" style={{ background: "var(--grey)", color: "var(--ink)" }}>{featured.category} · {featured.minutes} min</span></div>
            <h2 className="h2" style={{ fontSize: "clamp(34px, 4.2vw, 56px)", lineHeight: 1.02 }}>{featured.title}</h2>
            <p style={{ fontSize: 18 }}>{featured.summary}</p>
            <span className="row" style={{ gap: 14, fontWeight: 700, color: "var(--ink)" }}><span style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--green)", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon name="arrow" size={22} /></span> Read the story</span>
          </div>
          <div aria-hidden="true" style={{ flex: "1 1 440px", minHeight: 440, backgroundColor: "var(--mint-2)", backgroundImage: "radial-gradient(circle at 85% 12%, rgba(201,163,106,.32), transparent 40%)", padding: "40px 40px 0", display: "flex", alignItems: "flex-end", gap: 10 }}>
            {BARS.map((b) => (
              <div key={b.n} style={{ flex: 1, height: b.h, background: b.bg, borderRadius: "18px 18px 0 0", padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between", color: b.fg }}>
                <Icon name={b.icon} size={28} />
                <span style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1 }}>{b.n}</span>
              </div>
            ))}
          </div>
        </Link>
      </section>

      <section style={{ padding: "0 5vw 96px" }}>
        <div className="container stack" style={{ gap: 24 }}>
          <h2 className="h2" style={{ fontSize: 40 }}>More to read</h2>
          <div className="grid" style={{ ["--min" as string]: "340px" }}>
            {rest.map((p, i) => {
              const inner = (
                <>
                  <span className={`tile tile-${i === 0 ? "gold" : "green"}`} style={{ width: 56, height: 56, borderRadius: 16 }}><Icon name={p.icon} size={26} /></span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--green)", marginTop: 6 }}>{p.category}</span>
                  <span style={{ fontSize: 26, fontWeight: 800, color: "var(--ink)", letterSpacing: "-.02em", lineHeight: 1.15 }}>{p.title}</span>
                  <span className="between" style={{ alignItems: "center", marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--line)" }}>
                    <span className="small">{p.minutes} min read</span>
                    {hasArticle(p.slug) ? <span className="row" style={{ gap: 6, color: "var(--green)", fontWeight: 700, fontSize: 15 }}>Read <Icon name="arrow" size={16} /></span> : <span className="tag">Coming soon</span>}
                  </span>
                </>
              );
              return hasArticle(p.slug) ? (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card stack" style={{ padding: 28, gap: 14, textDecoration: "none" }}>{inner}</Link>
              ) : (
                <div key={p.slug} className="card stack" style={{ padding: 28, gap: 14 }}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 5vw 96px" }}>
        <div className="container banner stack center" style={{ alignItems: "center", gap: 20, padding: "clamp(40px, 6vw, 80px) clamp(28px, 5vw, 64px)" }}>
          <p style={{ fontSize: "clamp(48px, 7vw, 96px)", fontWeight: 800, lineHeight: 0.95, letterSpacing: "-.05em", color: "var(--ink)" }}>One tip. <span className="accent">Every week.</span></p>
          <p style={{ fontSize: 18, maxWidth: 480 }}>A practical growth tip straight to your Telegram. No spam.</p>
          <SubscribeForm />
        </div>
      </section>
    </>
  );
}
