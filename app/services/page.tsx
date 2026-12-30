import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon, Tile } from "@/components/Icon";
import { LogoMarquee } from "@/components/Sections";
import { services, site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Digital Marketing & Web Development Services",
  description: "Digital marketing, web development, mobile apps, branding, e-commerce and AI automation for businesses in Addis Ababa, all from one engineer-founded team.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <section className="hero hero-bg">
        <div className="container split" style={{ gap: 48 }}>
          <div className="stack" style={{ flex: "6 1 480px", gap: 22 }}>
            <span className="pill"><Icon name="layers" size={16} /> Our services</span>
            <h1 className="h1">Everything your business needs to grow. <span className="accent">One team.</span></h1>
            <p className="lead">Digital marketing, web development, mobile apps, branding and AI automation, built by engineers in Addis Ababa.</p>
            <a href="#what" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>See what we do <Icon name="arrow" size={18} /></a>
          </div>
          <div style={{ flex: "5 1 400px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
            <div className="card card-mint" style={{ padding: 26 }}><p className="stat-num" style={{ fontSize: 48, color: "var(--green)" }}>{stats.projects}</p><p style={{ marginTop: 6 }}>projects completed</p></div>
            <div className="card" style={{ padding: 26, transform: "translateY(24px)" }}><p className="stat-num" style={{ fontSize: 48 }}>{stats.years}</p><p style={{ marginTop: 6 }}>years of results</p></div>
            <div className="card card-sand" style={{ padding: 26 }}><p className="stat-num" style={{ fontSize: 48 }}>{stats.satisfaction}</p><p style={{ marginTop: 6 }}>client satisfaction</p></div>
            <div className="card" style={{ padding: 26, transform: "translateY(24px)" }}><p className="stat-num" style={{ fontSize: 48, color: "var(--green)" }}>{stats.support}</p><p style={{ marginTop: 6 }}>client support</p></div>
          </div>
        </div>
      </section>

      <LogoMarquee />

      <section style={{ padding: "96px 5vw 48px" }}>
        <div className="container row" style={{ borderRadius: 32, overflow: "hidden", background: "var(--mint-2)", border: "1px solid var(--mint-line)", gap: 0, alignItems: "stretch" }}>
          <div className="stack" style={{ flex: "1 1 460px", padding: "clamp(32px, 5vw, 64px)", gap: 18 }}>
            <span className="pill pill-white"><Icon name="star" size={14} /> Most popular</span>
            <h2 className="h2">Digital marketing that brings real customers</h2>
            <p style={{ fontSize: 18 }}>Social media, ads and video, with a view target agreed before we start.</p>
            <Link href="/services/digital-marketing" className="btn btn-primary" style={{ alignSelf: "flex-start", marginTop: 8 }}>Explore digital marketing <Icon name="arrow" size={18} /></Link>
          </div>
          <div className="stack" style={{ flex: "1 1 380px", padding: "clamp(32px, 5vw, 64px)", justifyContent: "center", gap: 8, backgroundColor: "#fff", backgroundImage: "radial-gradient(circle at 90% 10%, rgba(201,163,106,.22), transparent 45%), linear-gradient(160deg, #fff 40%, #f3f8f5 100%)", borderLeft: "1px solid var(--mint-line)" }}>
            <Image src="/logos/maryland.png" alt="Maryland International College" width={64} height={64} style={{ objectFit: "contain", background: "#fff", border: "1px solid var(--line)", borderRadius: 16, padding: 6 }} />
            <p className="big-num" style={{ fontSize: "clamp(72px, 9vw, 120px)", marginTop: 12 }}>2.46M</p>
            <p style={{ color: "var(--gold-dark)", fontWeight: 700, fontSize: 20 }}>views in 7 days</p>
            <p style={{ fontSize: 15 }}>Maryland International College</p>
          </div>
        </div>
      </section>

      <section id="what" style={{ padding: "48px 5vw 96px" }}>
        <div className="container stack" style={{ gap: 32 }}>
          <h2 className="h2" style={{ fontSize: 48 }}>More ways we help you grow</h2>
          <div className="grid" style={{ ["--min" as string]: "260px" }}>
            {services.map((s) => (
              <Link key={s.key} href={s.slug ? `/services/${s.slug}` : "/contact"} className="card stack" style={{ padding: 26, gap: 12, textDecoration: "none" }}>
                <Tile name={s.icon} />
                <p style={{ fontWeight: 800, color: "var(--ink)", fontSize: 21, marginTop: 4 }}>{s.name}</p>
                <p style={{ fontSize: 15 }}>{s.line}</p>
                <span className="row" style={{ gap: 6, color: "var(--green)", fontWeight: 700, fontSize: 15, marginTop: "auto" }}>{s.slug ? "Learn more" : "Ask about this"} <Icon name="arrow" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="section bg-grey">
        <div className="container stack" style={{ gap: 32 }}>
          <div className="between"><div className="stack" style={{ gap: 14 }}><span className="pill">Growth plans</span><h2 className="h2" style={{ fontSize: 48 }}>Pay for views, not for posts</h2></div><p style={{ maxWidth: 400 }}>Choose a target. We agree it up front and report every month.</p></div>
          <div className="grid" style={{ ["--min" as string]: "320px", gap: 20 }}>
            <div className="card stack" style={{ padding: 36, gap: 12 }}>
              <Tile name="trend" />
              <p style={{ fontWeight: 700, color: "var(--ink)", marginTop: 6 }}>Growth plan</p>
              <p className="stat-num" style={{ fontSize: 72 }}>2.5M</p>
              <p>views across Addis Ababa</p>
              <Link href="/contact" className="btn btn-outline-green" style={{ alignSelf: "flex-start", marginTop: 8 }}>Ask about Growth</Link>
            </div>
            <div className="card card-mint stack" style={{ padding: 36, gap: 12, border: "2px solid var(--green)", position: "relative", backgroundImage: "radial-gradient(circle at 100% 0%, rgba(201,163,106,.3), transparent 45%)" }}>
              <span className="pill pill-gold" style={{ position: "absolute", top: -14, right: 24 }}>Maximum presence</span>
              <Tile name="zap" tone="white" />
              <p style={{ fontWeight: 700, color: "var(--ink)", marginTop: 6 }}>Premium plan</p>
              <p className="stat-num" style={{ fontSize: 72, color: "var(--green)" }}>8M</p>
              <p>views across Addis Ababa</p>
              <Link href="/contact" className="btn btn-primary" style={{ alignSelf: "flex-start", marginTop: 8 }}>Ask about Premium</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container banner row" style={{ gap: 32, justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 480px" }}>
            <p style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 800, lineHeight: 1, letterSpacing: "-.04em", color: "var(--ink)" }}>Want one of these? Just ask.</p>
            <p style={{ fontSize: 18, marginTop: 14 }}>Call or message us. We&apos;ll tell you what fits your business.</p>
          </div>
          <div className="row">
            <a href={`tel:${site.phoneMain}`} className="btn btn-primary btn-lg"><Icon name="phone" size={20} /> Call us</a>
            <Link href="/contact" className="btn btn-outline-green btn-lg"><Icon name="msg" size={20} /> Send a message</Link>
          </div>
        </div>
      </section>
    </>
  );
}
