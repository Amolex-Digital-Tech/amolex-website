import Image from "next/image";
import Link from "next/link";
import { clients, site, testimonials } from "@/lib/site";
import { Icon } from "./Icon";

export function LogoMarquee() {
  return (
    <section style={{ padding: "28px 5vw", borderBottom: "1px solid #eef1ee" }}>
      <div className="container row" style={{ gap: 24, flexWrap: "nowrap" }}>
        <p style={{ flex: "none", fontSize: 14, fontWeight: 700, color: "var(--ink)", lineHeight: 1.3 }}>Trusted by<br />Addis businesses</p>
        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((g) => (
              <div key={g} className="marquee-group" aria-hidden={g === 1 ? true : undefined}>
                {clients.map((c) => (
                  <div key={c.file + g} className="marquee-item">
                    <Image src={`/logos/${c.file}`} alt={g === 0 ? c.name : ""} width={140} height={52} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LogoGrid() {
  return (
    <div className="grid" style={{ ["--min" as string]: "150px", gap: 12 }}>
      {clients.map((c) => (
        <div key={c.file} className="logo-tile">
          <Image src={`/logos/${c.file}`} alt={c.name} width={160} height={60} />
        </div>
      ))}
    </div>
  );
}

export function Testimonials({ title = "Clients who stayed for the results" }: { title?: string }) {
  return (
    <section className="section bg-grey">
      <div className="container stack" style={{ gap: 40 }}>
        <div className="stack center" style={{ alignItems: "center", gap: 14 }}>
          <span className="pill" style={{ alignSelf: "center" }}>In their words</span>
          <h2 className="h2">{title}</h2>
        </div>
        <div className="row" style={{ gap: 24, alignItems: "stretch" }}>
          {testimonials.map((t) => (
            <figure key={t.name} className="card pad-lg stack" style={{ margin: 0, flex: "1 1 380px", gap: 24 }}>
              <div className="between" style={{ alignItems: "center" }}>
                <Image src={`/logos/${t.logo}`} alt="" width={160} height={56} style={{ height: 56, width: "auto" }} />
                <span aria-hidden="true" style={{ fontSize: 72, lineHeight: 0.6, color: "var(--gold)", fontWeight: 800, height: 36 }}>“</span>
              </div>
              <blockquote style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: "var(--ink)" }}>{t.quote}</blockquote>
              <figcaption style={{ marginTop: "auto", paddingTop: 18, borderTop: "1px solid var(--line)" }}>
                <p style={{ fontWeight: 700, color: "var(--ink)" }}>{t.name}</p>
                <p className="small">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StickyBar({ text, cta, href }: { text: string; cta: string; href: string }) {
  return (
    <div className="sticky-bar">
      <div className="inner">
        <span className="dot" />
        <p>{text}</p>
        <a href={`tel:${site.phoneMain}`} className="icon-btn" aria-label="Call us" style={{ background: "#f2f5f2", border: 0 }}>
          <Icon name="phone" size={18} />
        </a>
        <Link href={href} className="btn btn-primary" style={{ minHeight: 44, padding: "0 20px", fontSize: 15, boxShadow: "none" }}>{cta}</Link>
      </div>
    </div>
  );
}

export function Statement({ before, struck, after, highlight }: { before: string; struck: string; after: string; highlight: string }) {
  return (
    <section className="section center" style={{ paddingTop: 112, paddingBottom: 112 }}>
      <p className="statement">
        {before} <span className="strike">{struck}</span> {after} <span className="highlight">{highlight}</span>
      </p>
    </section>
  );
}
