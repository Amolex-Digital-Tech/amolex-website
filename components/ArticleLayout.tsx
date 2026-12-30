import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { RequestCallForm } from "@/components/forms/RequestCallForm";
import { site } from "@/lib/site";

// Shared look for blog articles, matching /blog/4-step-marketing-framework.

export const serif: React.CSSProperties = { fontFamily: "var(--font-serif), Georgia, serif" };
export const h2: React.CSSProperties = { ...serif, fontSize: 32, marginTop: 12, letterSpacing: "-.01em" };
export const linkStyle: React.CSSProperties = { color: "var(--green)", fontWeight: 600 };

type Post = { slug: string; title: string; minutes: number; published?: string };

export function ArticleLayout({ post, kicker, standfirst, description, takeaways, ctaTitle, source, children }: {
  post: Post;
  kicker: string;
  standfirst: string;
  description: string;
  takeaways: string[];
  ctaTitle: string;
  source: string;
  children: React.ReactNode;
}) {
  const url = `${site.url}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description,
    mainEntityOfPage: url,
    url,
    ...(post.published ? { datePublished: post.published, dateModified: post.published } : {}),
    image: `${site.url}/media/amolex-ad-poster.jpg`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero" style={{ background: "var(--bg)", paddingBottom: 48 }}>
        <div className="container stack center" style={{ maxWidth: 860, alignItems: "center", gap: 22 }}>
          <Link href="/blog" className="small" style={{ fontWeight: 600, textDecoration: "none" }}>← All articles</Link>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".12em", color: "var(--gold-dark)" }}>{kicker.toUpperCase()}</p>
          <h1 style={{ ...serif, fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1.04, letterSpacing: "-.025em" }}>{post.title}</h1>
          <p style={{ ...serif, fontStyle: "italic", fontSize: 22, lineHeight: 1.5, color: "#33463d", maxWidth: 720 }}>{standfirst}</p>
          <div className="row" style={{ justifyContent: "center", gap: 14, borderTop: "1px solid #d8d4c8", borderBottom: "1px solid #d8d4c8", padding: "12px 0", width: "100%" }}>
            <Image src="/logo.png" alt="" width={75} height={28} style={{ height: 28, width: "auto" }} />
            <span className="small"><b style={{ color: "var(--ink)" }}>By the Amolex team</b> · {post.minutes} min read</span>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--bg)", padding: "24px 5vw 80px" }}>
        <article style={{ ...serif, maxWidth: 680, margin: "0 auto", fontSize: 20, lineHeight: 1.7, color: "#26332d", display: "flex", flexDirection: "column", gap: 22 }}>
          {children}
          <div className="stack" style={{ fontFamily: "var(--font-sans)", fontSize: 16, background: "var(--mint-2)", borderTop: "4px solid var(--green)", padding: 28, gap: 10, marginTop: 12 }}>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".1em", color: "var(--green)" }}>KEY TAKEAWAYS</p>
            {takeaways.map((t) => (
              <span key={t} className="row" style={{ gap: 10, color: "var(--ink)", flexWrap: "nowrap" }}><span style={{ color: "var(--green)", display: "flex" }}><Icon name="check" size={18} /></span>{t}</span>
            ))}
          </div>
        </article>
      </section>

      <section style={{ background: "var(--bg)", padding: "0 5vw 96px" }}>
        <div className="container card form-card row" style={{ maxWidth: 900, padding: "clamp(28px, 4vw, 48px)", gap: 32 }}>
          <div style={{ flex: "1 1 340px" }}>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".1em", color: "var(--gold-dark)" }}>WANT THIS DONE FOR YOU?</p>
            <p style={{ ...serif, fontSize: 34, fontWeight: 800, lineHeight: 1.1, color: "var(--ink)", marginTop: 8 }}>{ctaTitle}</p>
          </div>
          <div style={{ flex: "1 1 300px" }}><RequestCallForm source={source} /></div>
        </div>
      </section>
    </>
  );
}

/** A results box like the one in the 4-step article. Only use numbers from lib/site.ts. */
export function ResultBox({ client, note, stats }: { client: string; note: string; stats: [string, string][] }) {
  return (
    <div className="row" style={{ fontFamily: "var(--font-sans)", fontSize: 16, border: "2px solid var(--ink)", background: "#fff", padding: 24, gap: 20 }}>
      <div style={{ flex: "1 1 200px" }}><p style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".1em", color: "var(--gold-dark)" }}>FROM OUR WORK</p><p style={{ fontWeight: 700, color: "var(--ink)", marginTop: 6 }}>{client}</p><p className="small">{note}</p></div>
      <div className="row" style={{ gap: 24 }}>
        {stats.map(([n, l]) => (
          <div key={l}><p style={{ ...serif, fontSize: 40, fontWeight: 800, color: "var(--green)", lineHeight: 1 }}>{n}</p><p className="tiny">{l}</p></div>
        ))}
      </div>
    </div>
  );
}

export function Quote({ children }: { children: React.ReactNode }) {
  return <blockquote style={{ margin: "12px 0", padding: "8px 0 8px 28px", borderLeft: "4px solid var(--gold)", fontSize: 30, lineHeight: 1.3, fontWeight: 700, fontStyle: "italic", color: "var(--ink)" }}>{children}</blockquote>;
}
