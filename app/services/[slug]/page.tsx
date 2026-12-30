import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon, Tile } from "@/components/Icon";
import { Receipt } from "@/components/Receipt";
import { getServiceDetail, serviceDetails } from "@/lib/serviceDetails";
import { projects, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Only the six pages in lib/serviceDetails.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getServiceDetail((await params).slug);
  if (!s) return {};
  const path = `/services/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: `${s.title} | ${site.name}`, description: s.description, siteName: site.name, images: ["/media/amolex-ad-poster.jpg"] },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = getServiceDetail((await params).slug);
  if (!s) notFound();

  const url = `${site.url}/services/${s.slug}`;
  const lower = s.name.split(" ").map((w) => (w === "AI" ? w : w.toLowerCase())).join(" ");
  const project = s.project ? projects.find((p) => p.client === s.project) : undefined;
  const related = s.related.map((r) => serviceDetails.find((d) => d.slug === r)).filter((d) => d !== undefined);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url,
      areaServed: { "@type": "City", name: "Addis Ababa" },
      provider: { "@type": "ProfessionalService", name: site.name, url: site.url, telephone: site.phoneMain, email: site.email },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero hero-bg">
        <div className="container stack" style={{ gap: 22, maxWidth: 1000, marginLeft: "auto", marginRight: "auto" }}>
          <nav aria-label="Breadcrumb" className="small row" style={{ gap: 8 }}>
            <Link href="/" style={{ textDecoration: "none" }}>Home</Link><span aria-hidden="true">/</span>
            <Link href="/services" style={{ textDecoration: "none" }}>Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: "var(--ink)", fontWeight: 600 }}>{s.name}</span>
          </nav>
          <span className="pill" style={{ alignSelf: "flex-start" }}><Icon name={s.icon} size={16} /> {s.name}</span>
          <h1 className="h1">{s.h1}</h1>
          <p className="lead" style={{ fontSize: 20, maxWidth: 720 }}>{s.intro}</p>
          <div className="row" style={{ gap: 12 }}>
            <Link href="/contact" className="btn btn-primary btn-lg">Get your growth plan <Icon name="arrow" size={18} /></Link>
            <a href={`tel:${site.phoneMain}`} className="btn btn-outline-green btn-lg"><Icon name="phone" size={18} /> Call {site.phones[0]}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 20 }}>
          <div className="card stack" style={{ padding: "clamp(26px, 4vw, 40px)", gap: 16 }}>
            <Tile name="users" />
            <h2 className="h2" style={{ fontSize: 32 }}>Who it&apos;s for</h2>
            {s.forWho.map((t) => (
              <p key={t} className="row" style={{ gap: 10, flexWrap: "nowrap", alignItems: "flex-start" }}><span style={{ color: "var(--green)", display: "flex", flex: "none", marginTop: 4 }}><Icon name="check" size={18} /></span>{t}</p>
            ))}
          </div>
          <div className="card card-mint stack" style={{ padding: "clamp(26px, 4vw, 40px)", gap: 16 }}>
            <Tile name="layers" tone="white" />
            <h2 className="h2" style={{ fontSize: 32 }}>What&apos;s included</h2>
            {s.included.map((t) => (
              <p key={t} className="row" style={{ gap: 10, flexWrap: "nowrap", alignItems: "flex-start", color: "var(--ink)" }}><span style={{ color: "var(--green)", display: "flex", flex: "none", marginTop: 4 }}><Icon name="check" size={18} /></span>{t}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-grey">
        <div className="container stack" style={{ gap: 32 }}>
          <h2 className="h2">How we work</h2>
          <div className="grid" style={{ ["--min" as string]: "230px" }}>
            {s.steps.map((st, i) => (
              <div key={st.title} className="card stack" style={{ padding: 26, gap: 10 }}>
                <span className="stat-num" style={{ fontSize: 40, color: "var(--green)" }}>{i + 1}</span>
                <h3 style={{ fontSize: 21, color: "var(--ink)" }}>{st.title}</h3>
                <p style={{ fontSize: 15 }}>{st.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {project && (
        <section className="section">
          <div className="container row" style={{ gap: 48, alignItems: "center" }}>
            <div className="stack" style={{ flex: "1 1 360px", gap: 14 }}>
              <span className="pill" style={{ alignSelf: "flex-start" }}>From our work</span>
              <h2 className="h2">{project.client}</h2>
              <p style={{ fontSize: 18 }}>A recent {lower} project. See more results on our portfolio.</p>
              <Link href="/portfolio" className="btn btn-outline" style={{ alignSelf: "flex-start" }}>See the portfolio <Icon name="arrow" size={18} /></Link>
            </div>
            <div style={{ flex: "1 1 340px", maxWidth: 420 }}><Receipt p={project} rotate={-1.5} /></div>
          </div>
        </section>
      )}

      <section className={`section${project ? " bg-grey" : ""}`}>
        <div className="container stack" style={{ gap: 24, maxWidth: 900, marginLeft: "auto", marginRight: "auto" }}>
          <h2 className="h2">Common questions</h2>
          <div className="stack" style={{ gap: 12 }}>
            {s.faqs.map((f, i) => (
              <details key={f.q} className="card" open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: project ? undefined : 0 }}>
        <div className="container stack" style={{ gap: 24 }}>
          <h2 className="h2" style={{ fontSize: 36 }}>Related services</h2>
          <div className="grid" style={{ ["--min" as string]: "260px" }}>
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="card stack" style={{ padding: 26, gap: 12, textDecoration: "none" }}>
                <Tile name={r.icon} />
                <span style={{ fontWeight: 800, color: "var(--ink)", fontSize: 21, marginTop: 4 }}>{r.name}</span>
                <span className="row" style={{ gap: 6, color: "var(--green)", fontWeight: 700, fontSize: 15, marginTop: "auto" }}>Learn more <Icon name="arrow" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container banner row" style={{ gap: 32, justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 480px" }}>
            <p style={{ fontSize: "clamp(36px, 4.6vw, 56px)", fontWeight: 800, lineHeight: 1.05, color: "var(--ink)" }}>Ready to talk about {lower}?</p>
            <p style={{ fontSize: 18, marginTop: 14 }}>Tell us your goal. We&apos;ll call you back with a plan.</p>
          </div>
          <div className="row">
            <Link href="/contact" className="btn btn-primary btn-lg"><Icon name="msg" size={20} /> Contact us</Link>
            <a href={`tel:${site.phoneMain}`} className="btn btn-outline-green btn-lg"><Icon name="phone" size={20} /> Call us</a>
          </div>
        </div>
      </section>
    </>
  );
}
