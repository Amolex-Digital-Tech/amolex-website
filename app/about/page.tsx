import type { Metadata } from "next";
import Link from "next/link";
import { Icon, Tile } from "@/components/Icon";
import { LogoMarquee, StickyBar } from "@/components/Sections";
import { RequestCallForm } from "@/components/forms/RequestCallForm";
import { site, stats, team } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Our Digital Agency in Addis Ababa",
  description: "Meet the engineer-founded digital agency in Addis Ababa: over two years of marketing, web and branding work, with a target agreed before every campaign.",
  alternates: { canonical: "/about" },
};

const stages = [
  { n: 1, name: "Awareness", who: "Stranger", icon: "users", title: "People in Addis discover you", desc: "We put your business in front of the right people across the city, again and again, until they know your name.", bg: "var(--mint)" },
  { n: 2, name: "Consideration", who: "Interested", icon: "search", title: "They start comparing you", desc: "Helpful content, real results and clear offers show them why you are the better choice.", bg: "var(--sand)" },
  { n: 3, name: "Conversion", who: "Customer", icon: "msg", title: "They contact you and buy", desc: "Easy ways to message, call, book or visit turn their interest into real customers.", bg: "var(--mint)" },
  { n: 4, name: "Retention", who: "Loyal fan", icon: "heart", title: "They come back and recommend you", desc: "Follow-ups and offers keep customers returning, and monthly reports show you what is working.", bg: "var(--sand)" },
];

const values = [
  ["trend", "Client success", "We measure our success by the growth of our clients."],
  ["bulb", "Innovation", "We constantly explore new technologies and creative solutions."],
  ["shield", "Integrity", "We build trust through transparency, honesty and ethical practices."],
  ["award", "Quality excellence", "We deliver exceptional quality in every project we undertake."],
  ["users", "Collaboration", "We work closely with clients as partners to achieve shared goals."],
  ["refresh", "Continuous improvement", "We constantly refine our processes and skills to serve better."],
];

const compare = [
  ["Sell a number of videos and posts", "Commit to targets: views, reach and customers"],
  ["Marketing only", "Marketing plus software, apps, AI and e-commerce"],
  ["Generic packages", "Plans matched to your business and budget"],
  ["Activity-based reporting", "Reporting on reach, inquiries and outcomes"],
  ["One-off projects", "Long-term partnership for sustainable growth"],
];

const serve = [
  ["cap", "Education", "more student inquiries"],
  ["bag", "Retail", "more visits and orders"],
  ["building", "Real estate", "more property leads"],
  ["utensils", "Restaurants", "more tables and orders"],
  ["heart", "Healthcare", "more appointments"],
  ["briefcase", "Services", "more bookings"],
];

function StageWindow({ n }: { n: number }) {
  const shell: React.CSSProperties = { width: 220, background: "#fff", borderRadius: 18, boxShadow: "0 16px 32px -14px rgba(16,24,40,.3)", padding: 14, display: "flex", flexDirection: "column", gap: 8 };
  if (n === 1)
    return (
      <div style={shell}>
        <div className="row" style={{ gap: 8, flexWrap: "nowrap" }}><span style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--green)" }} /><div><p style={{ fontSize: 12, fontWeight: 700, color: "var(--ink)", lineHeight: 1.2 }}>Your business</p><p style={{ fontSize: 10, lineHeight: 1.2 }}>Sponsored</p></div></div>
        <div style={{ height: 84, borderRadius: 10, background: "linear-gradient(135deg, #0e4d36, #4f876a)" }} />
        <p className="row" style={{ gap: 6, fontSize: 11, fontWeight: 600, color: "var(--green)" }}><Icon name="eye" size={14} /> Seen across Addis</p>
      </div>
    );
  if (n === 2)
    return (
      <div style={{ ...shell, background: "transparent", boxShadow: "none", padding: 0, gap: 10 }}>
        <div style={{ background: "#fff", opacity: 0.6, borderRadius: 14, padding: "10px 12px", fontSize: 12, color: "#7a8a82" }}>Another option</div>
        <div style={{ background: "#fff", border: "2px solid var(--green)", borderRadius: 14, padding: 12, display: "flex", flexDirection: "column", gap: 6, boxShadow: "0 16px 32px -14px rgba(16,24,40,.3)" }}>
          <p style={{ fontSize: 13, fontWeight: 800, color: "var(--ink)" }}>Your business</p>
          {["Clear offer", "Real results", "Quick answers"].map((t) => <span key={t} className="row" style={{ gap: 6, fontSize: 12, color: "var(--ink)" }}><span style={{ color: "var(--green)", display: "flex" }}><Icon name="check" size={14} /></span>{t}</span>)}
        </div>
        <div style={{ background: "#fff", opacity: 0.6, borderRadius: 14, padding: "10px 12px", fontSize: 12, color: "#7a8a82" }}>Another option</div>
      </div>
    );
  if (n === 3)
    return (
      <div style={shell}>
        <p style={{ alignSelf: "flex-start", maxWidth: "80%", background: "#f2f5f2", borderRadius: "12px 12px 12px 4px", padding: "7px 10px", fontSize: 11, color: "var(--ink)" }}>Hello! Can I book for this week?</p>
        <p style={{ alignSelf: "flex-end", maxWidth: "80%", background: "var(--green)", color: "#fff", borderRadius: "12px 12px 4px 12px", padding: "7px 10px", fontSize: 11 }}>Yes! Tap below to book.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
          {[["phone", "Call"], ["msg", "Message"], ["clock", "Book"]].map(([i, t]) => <span key={t} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 10, fontWeight: 700, color: t === "Book" ? "var(--green-dark)" : "var(--green)", background: t === "Book" ? "var(--gold)" : "var(--mint)", borderRadius: 10, padding: "6px 0" }}><Icon name={i} size={14} />{t}</span>)}
        </div>
      </div>
    );
  return (
    <div style={shell}>
      <div className="between" style={{ alignItems: "center" }}><p style={{ fontSize: 12, fontWeight: 800, color: "var(--ink)" }}>Monthly report</p><span style={{ color: "var(--green)", display: "flex" }}><Icon name="chart" size={16} /></span></div>
      <div style={{ display: "flex", alignItems: "end", gap: 6, height: 64 }}>
        {[["35%", "#dce8e0"], ["50%", "#bfd6c8"], ["62%", "#a9c9b7"], ["80%", "#4f876a"], ["100%", "#0e4d36"]].map(([h, c], i) => <span key={i} style={{ flex: 1, height: h, background: c, borderRadius: "6px 6px 0 0" }} />)}
      </div>
      <span className="row" style={{ gap: 6, fontSize: 11, fontWeight: 700, color: "var(--gold-dark)", background: "var(--sand)", borderRadius: 99, padding: "5px 9px", alignSelf: "flex-start" }}><Icon name="send" size={12} /> Offer sent to past customers</span>
    </div>
  );
}

export default function About() {
  return (
    <>
      <section className="hero hero-bg">
        <div className="container split">
          <div className="stack" style={{ flex: "7 1 520px", gap: 22 }}>
            <span className="pill"><Icon name="cog" size={16} /> About Amolex Digital Tech</span>
            <h1 className="h1">Founded by engineers. <span className="accent">Built to get you customers.</span></h1>
            <p className="lead">For more than two years we&apos;ve brought an engineering mindset to digital marketing, web development and branding in Addis Ababa: every campaign is planned, measured and improved like a system, with a target agreed before we start.</p>
            <div className="row"><a href="#talk" className="btn btn-primary">Talk to the team <Icon name="arrow" size={18} /></a><Link href="/#builder" className="btn btn-outline">Set your target</Link></div>
          </div>
          <div className="card form-card" style={{ flex: "5 1 360px", padding: 0, overflow: "hidden" }}>
            <div className="between" style={{ alignItems: "center", padding: "24px 28px", borderBottom: "1px solid var(--line)" }}><p style={{ fontWeight: 800, color: "var(--ink)", fontSize: 18 }}>Amolex at a glance</p><span className="tag">Fact sheet</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {[[stats.years, "years of results"], [stats.projects, "projects completed"], ["8", "people in one team"], [stats.satisfaction, "client satisfaction"]].map(([v, l], i) => (
                <div key={l} style={{ padding: "22px 28px", borderBottom: "1px solid var(--line)", borderRight: i % 2 === 0 ? "1px solid var(--line)" : undefined }}><p style={{ fontSize: 36, fontWeight: 800, color: "var(--ink)", lineHeight: 1 }}>{v}</p><p className="small">{l}</p></div>
              ))}
            </div>
            <div className="stack" style={{ padding: "20px 28px", gap: 12, fontSize: 15, color: "var(--ink)" }}>
              <span className="row" style={{ gap: 10 }}><span style={{ color: "var(--green)", display: "flex" }}><Icon name="cog" size={18} /></span> Founded by engineers</span>
              <span className="row" style={{ gap: 10 }}><span style={{ color: "var(--green)", display: "flex" }}><Icon name="pin" size={18} /></span> <a className="contact-link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{site.addressShort}</a></span>
              <span className="row" style={{ gap: 10 }}><span className="dot" style={{ margin: "0 5px" }} /> 24/7 client support</span>
            </div>
          </div>
        </div>
      </section>

      <LogoMarquee />

      <section className="section center" style={{ paddingTop: 120, paddingBottom: 120 }}>
        <span className="pill" style={{ marginBottom: 24 }}>Our belief</span>
        <p className="statement" style={{ fontSize: "clamp(40px, 6.4vw, 88px)" }}>We don&apos;t build <span className="strike">digital presence.</span> We build <span className="highlight">market positions.</span></p>
        <p className="lead" style={{ margin: "28px auto 0", maxWidth: 640 }}>Our objective is not to make your business active online. It&apos;s to make it more visible, more trusted, and harder to compete with.</p>
      </section>

      <section style={{ padding: "0 5vw 112px" }}>
        <div className="container bento">
          <div className="card card-flat stack" style={{ gridColumn: "span 7", gridRow: "span 2", padding: 44, gap: 18 }}>
            <span className="pill">Who we are</span>
            <h2 className="h2" style={{ fontSize: 44 }}>One team for marketing and technology</h2>
            <p>Instead of selling a number of posts or videos, we commit to results: how many people see your business, and how many become your customers.</p>
            <p>Our strategists, designers, creators and developers build everything from high-performing campaigns to custom software, websites, mobile apps and AI automation, all in one place. So the campaign, the website and the follow-up all work toward the same number.</p>
          </div>
          <div className="card card-flat card-mint stack" style={{ gridColumn: "span 5", padding: 32, gap: 12 }}><Tile name="target" tone="white" /><h3 className="h3">Our mission</h3><p style={{ fontSize: 15 }}>Empower businesses to grow by strengthening their digital presence through effective marketing, strategic brand building and innovative technology.</p></div>
          <div className="card card-flat stack" style={{ gridColumn: "span 5", padding: 32, gap: 12 }}><Tile name="eye" tone="gold" /><h3 className="h3">Our vision</h3><p style={{ fontSize: 15 }}>To become a trusted digital growth partner, helping businesses stand out, scale and succeed.</p></div>
        </div>
      </section>

      <section className="section bg-grey">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="between">
            <div className="stack" style={{ gap: 14 }}>
              <span className="pill">How we work</span>
              <h2 className="h2" style={{ maxWidth: 720 }}>How a stranger becomes your loyal customer</h2>
              <p style={{ maxWidth: 620 }}>Every person who buys from you goes through four stages. We plan and run all four, so no one gets lost on the way.</p>
            </div>
            <a href="#talk" className="btn btn-primary">Start with awareness <Icon name="arrow" size={18} /></a>
          </div>
          <div className="row" style={{ gap: 20, alignItems: "stretch" }}>
            {stages.map((s) => (
              <article key={s.n} className="card" style={{ flex: "1 1 260px", padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ background: s.bg, height: 230, padding: 20, display: "flex", alignItems: "center", justifyContent: "center" }}><StageWindow n={s.n} /></div>
                <div className="stack" style={{ padding: 24, gap: 10, flex: 1 }}>
                  <div className="between" style={{ alignItems: "center" }}><span className="pill">{s.n} · {s.name}</span><span style={{ fontSize: 13, fontWeight: 600, color: "var(--gold-dark)" }}>{s.who}</span></div>
                  <h3 className="h3" style={{ fontSize: 21 }}>{s.title}</h3>
                  <p style={{ fontSize: 15 }}>{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="tiny center">The small screens are examples of what each stage looks like.</p>
        </div>
      </section>

      <section className="section">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="stack center" style={{ gap: 14, alignItems: "center" }}><span className="pill" style={{ alignSelf: "center" }}>Our strategic model</span><h2 className="h2" style={{ maxWidth: 760 }}>Why, how and what: one system for growth</h2></div>
          <div className="row" style={{ gap: 12, alignItems: "stretch" }}>
            {[["Why", "Why should your business win?", "We identify market opportunity, customer needs and differentiation."], ["How", "How do we build that position?", "Strategy, branding, content, technology and analytics combined into one system."], ["What", "What do we deploy?", "Websites, apps, campaigns and AI systems: the instruments that execute the strategy."]].map(([k, t, d], i) => (
              <div key={k} style={{ display: "contents" }}>
                {i > 0 && <span aria-hidden="true" style={{ flex: "none", alignSelf: "center", color: "var(--gold)", display: "flex" }}><Icon name="arrow" size={28} /></span>}
                <div className={`card card-flat stack${k === "What" ? " card-mint" : ""}`} style={{ flex: "1 1 280px", padding: 32, gap: 10 }}>
                  <p style={{ fontSize: 44, fontWeight: 800, color: k === "What" ? "#bfd6c8" : "#e3e9e5", lineHeight: 1 }}>{k}</p>
                  <h3 className="h3" style={{ fontSize: 21 }}>{t}</h3>
                  <p style={{ fontSize: 15 }}>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-grey">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="stack center" style={{ gap: 14, alignItems: "center" }}><span className="pill" style={{ alignSelf: "center" }}>Why Amolex</span><h2 className="h2" style={{ maxWidth: 720 }}>Not another agency that posts and hopes</h2></div>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", background: "var(--bg)", borderBottom: "1px solid var(--line)", fontWeight: 700, fontSize: 15 }}><p style={{ padding: "18px 32px", color: "#7a8a82" }}>Traditional agencies</p><p style={{ padding: "18px 32px", color: "var(--green)", background: "var(--mint)" }}>Amolex Digital Tech</p></div>
            {compare.map(([a, b]) => (
              <div key={a} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", borderBottom: "1px solid var(--line)" }}>
                <p className="row" style={{ padding: "20px 32px", color: "#9aa8a1", textDecoration: "line-through", textDecorationColor: "var(--gold)", gap: 12, flexWrap: "nowrap" }}><Icon name="x" size={18} /> {a}</p>
                <p className="row" style={{ padding: "20px 32px", color: "var(--ink)", fontWeight: 600, background: "#f6faf7", gap: 12, flexWrap: "nowrap" }}><span style={{ color: "var(--green)", display: "flex" }}><Icon name="check" size={20} /></span>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="between"><div className="stack" style={{ gap: 14 }}><span className="pill">Our values</span><h2 className="h2">What we stand for</h2></div><p style={{ maxWidth: 420 }}>The rules we work by, so you know what to expect from day one.</p></div>
          <div className="grid" style={{ ["--min" as string]: "340px" }}>
            {values.map(([i, t, d]) => (
              <div key={t} className="card card-flat row" style={{ padding: 26, gap: 18, alignItems: "flex-start", flexWrap: "nowrap" }}><Tile name={i} /><div><h3 className="h3" style={{ fontSize: 19 }}>{t}</h3><p style={{ fontSize: 15, marginTop: 6 }}>{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-grey">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="between"><div className="stack" style={{ gap: 14 }}><span className="pill">Our team</span><h2 className="h2">The people behind your results</h2></div></div>
          <div className="grid" style={{ ["--min" as string]: "260px" }}>
            {team.map((m, k) => (
              <div key={m.name} className="card stack center" style={{ padding: 28, alignItems: "center", gap: 12 }}>
                <div aria-hidden="true" style={{ width: 88, height: 88, borderRadius: "50%", background: k < 2 ? "var(--green)" : k < 6 ? "var(--mint)" : "var(--sand)", color: k < 2 ? "#fff" : k < 6 ? "var(--green)" : "var(--gold-dark)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800 }}>{m.initials}</div>
                <h3 className="h3" style={{ fontSize: 18 }}>{m.name}</h3>
                <p className="small">{m.role}</p>
              </div>
            ))}
            <a href="#talk" className="card card-flat stack center" style={{ padding: 28, alignItems: "center", justifyContent: "center", gap: 12, border: "2px dashed #c9d5cd", background: "transparent", textDecoration: "none" }}>
              <span style={{ width: 88, height: 88, borderRadius: "50%", background: "var(--gold)", color: "var(--green-dark)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>+</span>
              <h3 className="h3" style={{ fontSize: 18 }}>Your business</h3>
              <span style={{ color: "var(--green)", fontWeight: 600, fontSize: 15 }}>Join our clients →</span>
            </a>
          </div>
          {/* TODO: replace initials with team photos */}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="stack" style={{ flex: "1 1 360px", gap: 16 }}><span className="pill">Who we serve</span><h2 className="h2">Whatever you sell, we get you customers</h2><p>From schools to clinics, the goal is the same: more of the right people reaching out.</p></div>
          <div className="row" style={{ flex: "1.3 1 460px", gap: 12 }}>
            {serve.map(([i, t, d], k) => (
              <span key={t} className="row" style={{ gap: 10, padding: k % 4 === 0 ? "18px 26px" : "14px 22px", borderRadius: 999, background: k === 0 ? "var(--green)" : k === 4 ? "var(--mint)" : k === 2 ? "var(--sand)" : "#fff", border: k === 0 || k === 4 || k === 2 ? 0 : "1px solid #e3e9e5", color: k === 0 ? "#fff" : "var(--ink)", fontSize: k % 4 === 0 ? 22 : 18, fontWeight: 700, transform: `rotate(${[-2, 0, 1.5, 0, -1, 0][k]}deg)`, flexWrap: "nowrap" }}>
                <Icon name={i} size={k % 4 === 0 ? 24 : 20} /> {t} <span style={{ fontSize: 14, fontWeight: 500, color: k === 0 ? "#c5d6cc" : "#5c6b63" }}>{d}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="talk" style={{ padding: "0 5vw 96px" }}>
        <div className="container banner row" style={{ gap: 48 }}>
          <div style={{ flex: "1 1 420px" }}>
            <p style={{ fontSize: "clamp(40px, 5vw, 68px)", fontWeight: 800, lineHeight: 1, letterSpacing: "-.04em", color: "var(--ink)" }}>Meet the engineers behind your growth.</p>
            <p style={{ fontSize: 19, marginTop: 18 }}>Leave your number and the team will call you to talk through your business and your target.</p>
          </div>
          <div className="card form-card" style={{ flex: "1 1 380px", padding: 32 }}><RequestCallForm source="About: meet the team" /></div>
        </div>
      </section>

      <StickyBar text="Talk to the team behind the results" cta="Request a call" href="/about#talk" />
    </>
  );
}
