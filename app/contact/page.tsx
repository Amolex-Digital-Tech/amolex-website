import type { Metadata } from "next";
import Image from "next/image";
import { Icon, Tile } from "@/components/Icon";
import { ContactWizard } from "@/components/forms/ContactWizard";
import { googleReviewUrl, site, tel } from "@/lib/site";
import { SocialLinks } from "@/components/Social";

export const metadata: Metadata = {
  title: "Contact Our Addis Ababa Office",
  description: `Visit our office in Legehar, Addis Ababa, call ${site.phones[0]}, or answer three quick questions and we'll call you back with a plan for your business.`,
  alternates: { canonical: "/contact" },
};

const ways = [
  { href: tel(site.phones[0]), icon: "phone", label: "Call us", value: site.phones[0] },
  { href: site.telegramChat, icon: "send", label: "Message us on Telegram", value: site.phones[0] },
  { href: `mailto:${site.email}`, icon: "mail", label: "Email", value: site.email },
  { href: "#visit", icon: "pin", label: "Visit us", value: site.addressShort },
];

const faqs = [
  { q: "I'm not sure what I need. Should I still contact you?", a: "Yes. Choose \"Not sure yet\" and we'll recommend the right services for your goal." },
  { q: "How is the price set?", a: "Your budget sets your target. We match the plan to your business and agree the number before we start." },
  { q: "Can existing clients reach you any time?", a: "Yes. We offer 24/7 support for our clients." },
];

export default function Contact() {
  return (
    <>
      <section className="hero hero-bg" style={{ borderBottom: 0, paddingBottom: 96 }}>
        <div className="container row" style={{ gap: 56, alignItems: "flex-start" }}>
          <div className="stack" style={{ flex: "1 1 440px", gap: 22 }}>
            <span className="pill"><span className="dot" /> Contact us</span>
            <h1 className="h1">Let&apos;s talk about <span className="accent">your growth.</span></h1>
            <p className="lead" style={{ maxWidth: 480 }}>Talk to our digital marketing and web team in Addis Ababa. Answer three quick questions and we&apos;ll call you back with a plan and a target for your business.</p>
            <div className="stack" style={{ gap: 10, marginTop: 8 }}>
              {ways.map((w) => (
                <a key={w.label} href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="card card-flat row" style={{ padding: "18px 20px", gap: 16, textDecoration: "none", flexWrap: "nowrap" }}>
                  <Tile name={w.icon} />
                  <div style={{ flex: 1 }}><p style={{ fontSize: 13 }}>{w.label}</p><p style={{ fontWeight: 800, color: "var(--ink)", fontSize: 18, overflowWrap: "anywhere" }}>{w.value.includes("@") ? <>{w.value.split("@")[0]}@<wbr />{w.value.split("@")[1]}</> : w.value}</p></div>
                  <span style={{ color: "var(--green)", display: "flex" }}><Icon name="arrow" size={20} /></span>
                </a>
              ))}
            </div>
            <p className="small row" style={{ gap: 8 }}><span className="dot" /> Other numbers:{" "}
              {site.phones.slice(1).map((ph, i) => (<span key={ph}>{i > 0 && " · "}<a className="contact-link" href={tel(ph)} style={{ fontWeight: 700, color: "var(--ink)" }}>{ph}</a></span>))}
            </p>
            <div className="row" style={{ gap: 14 }}><span className="small" style={{ fontWeight: 700, color: "var(--ink)" }}>Follow us</span><SocialLinks /></div>
            {googleReviewUrl && (
              <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer" className="small row contact-link" style={{ gap: 8, fontWeight: 700, color: "var(--ink)" }}><Icon name="star" size={16} /> Review us on Google</a>
            )}
          </div>
          <div className="card form-card" style={{ flex: "1.1 1 460px", padding: 36, boxShadow: "0 1px 2px rgba(16,24,40,.04), 0 32px 64px -28px rgba(16,24,40,.28)" }}>
            <ContactWizard />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack" style={{ gap: 32 }}>
          <h2 className="h2 center" style={{ fontSize: 44 }}>What happens next</h2>
          <div className="grid" style={{ ["--min" as string]: "280px" }}>
            {[["You send the form", "Three quick answers, or just call us."], ["We call you", "We learn about your business, your customers and your budget."], ["You get a plan and a target", "A clear number agreed up front, before any work starts."]].map(([t, d], i) => (
              <div key={t} className={`card card-flat stack${i === 2 ? " card-mint" : ""}`} style={{ padding: 28, gap: 12 }}>
                <span style={{ width: 44, height: 44, borderRadius: "50%", background: i === 2 ? "var(--green)" : "var(--mint)", color: i === 2 ? "#fff" : "var(--green)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>{i + 1}</span>
                <h3 className="h3" style={{ fontSize: 20 }}>{t}</h3>
                <p style={{ fontSize: 15 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 5vw 96px" }}>
        <div className="container row" style={{ gap: 16, alignItems: "stretch" }}>
          <figure className="card card-flat stack" style={{ margin: 0, flex: "2 1 480px", padding: 32, gap: 18 }}>
            <blockquote style={{ margin: 0, fontSize: 21, lineHeight: 1.5, color: "var(--ink)", fontWeight: 600 }}>“Their creative content and strategic campaigns significantly boosted our online presence and engagement.”</blockquote>
            <figcaption className="row" style={{ gap: 12 }}><Image src="/logos/majestic.png" alt="" width={80} height={40} style={{ height: 40, width: "auto" }} /><span className="small"><b style={{ color: "var(--ink)" }}>Majestic Trading PLC</b> · Client</span></figcaption>
          </figure>
          <div className="card card-flat stack" style={{ flex: "1 1 220px", padding: 32, justifyContent: "center" }}><p className="stat-num" style={{ fontSize: 48, color: "var(--green)" }}>2.46M</p><p style={{ marginTop: 6 }}>views in 7 days for Maryland International College</p></div>
          <div className="card card-flat stack" style={{ flex: "1 1 220px", padding: 32, justifyContent: "center" }}><p className="stat-num" style={{ fontSize: 48 }}>95%</p><p style={{ marginTop: 6 }}>client satisfaction</p></div>
        </div>
      </section>

      <section style={{ padding: "0 5vw 96px" }}>
        <div className="container bento" style={{ gap: 40 }}>
          <div className="span-5"><h2 className="h2" style={{ fontSize: 44 }}>Quick answers</h2></div>
          <div className="span-7 stack" style={{ gap: 10 }}>
            {faqs.map((f, i) => <details key={f.q} className="card" open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section id="visit" style={{ padding: "0 5vw 96px" }}>
        <div className="container card card-flat row" style={{ padding: 0, overflow: "hidden", gap: 0, alignItems: "stretch" }}>
          <div className="stack" style={{ flex: "1 1 380px", padding: 40, gap: 14 }}>
            <h2 className="h2" style={{ fontSize: 36 }}>Visit our office</h2>
            {[["pin", site.address, site.mapsUrl], ["phone", site.phones[0], tel(site.phones[0])], ["mail", site.email, `mailto:${site.email}`]].map(([i, t, href]) => (
              <a key={i} href={href} {...(i === "pin" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="row contact-link" style={{ gap: 12, color: "var(--ink)", flexWrap: "nowrap", alignItems: "flex-start", overflowWrap: "anywhere" }}><span style={{ color: "var(--green)", display: "flex", flex: "none" }}><Icon name={i} size={20} /></span>{t}</a>
            ))}
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ alignSelf: "flex-start", marginTop: 6 }}><Icon name="pin" size={18} /> Get directions</a>
          </div>
          <div style={{ flex: "1.4 1 420px", minHeight: 320 }}>
            <iframe
              title="Amolex Digital Tech office on the map"
              src={site.mapsEmbed}
              style={{ border: 0, width: "100%", height: "100%", minHeight: 320, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
