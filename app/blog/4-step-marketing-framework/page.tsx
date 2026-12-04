import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { RequestCallForm } from "@/components/forms/RequestCallForm";
import { posts, site } from "@/lib/site";

const post = posts[0];

export const metadata: Metadata = {
  title: post.title,
  description: "Awareness, consideration, conversion and retention: how every customer moves through four stages, and what to do at each one.",
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: { type: "article" },
};

const serif: React.CSSProperties = { fontFamily: "var(--font-serif), Georgia, serif" };
const h2: React.CSSProperties = { ...serif, fontSize: 32, marginTop: 12, letterSpacing: "-.01em" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: post.title,
  author: { "@type": "Organization", name: site.name },
  publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
};

export default function Article() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero" style={{ background: "var(--bg)", paddingBottom: 48 }}>
        <div className="container stack center" style={{ maxWidth: 860, alignItems: "center", gap: 22 }}>
          <Link href="/blog" className="small" style={{ fontWeight: 600, textDecoration: "none" }}>← All articles</Link>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".12em", color: "var(--gold-dark)" }}>MARKETING STRATEGY</p>
          <h1 style={{ ...serif, fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1.04, letterSpacing: "-.025em" }}>{post.title}</h1>
          <p style={{ ...serif, fontStyle: "italic", fontSize: 22, lineHeight: 1.5, color: "#33463d", maxWidth: 720 }}>Every person who buys from you moves through the same four stages. Get one wrong and they slip away. Here is how we plan all four.</p>
          <div className="row" style={{ justifyContent: "center", gap: 14, borderTop: "1px solid #d8d4c8", borderBottom: "1px solid #d8d4c8", padding: "12px 0", width: "100%" }}>
            <Image src="/logo.png" alt="" width={75} height={28} style={{ height: 28, width: "auto" }} />
            <span className="small"><b style={{ color: "var(--ink)" }}>By the Amolex team</b> · {post.minutes} min read</span>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--bg)", padding: "0 5vw 40px" }}>
        <div aria-hidden="true" className="container" style={{ maxWidth: 1040, height: 300, borderRadius: 8, overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", alignItems: "end", gap: 8, background: "var(--mint-2)", padding: "28px 28px 0" }}>
          {[["100%", "#dce8e0", "var(--ink)", "eye", "1 · Awareness"], ["78%", "#a9c9b7", "var(--ink)", "search", "2 · Consideration"], ["58%", "#4f876a", "#fff", "msg", "3 · Conversion"], ["42%", "#0e4d36", "#fff", "refresh", "4 · Retention"]].map(([h, bg, fg, i, t]) => (
            <div key={t} style={{ height: h, background: bg, borderRadius: "6px 6px 0 0", padding: 16, color: fg }}><Icon name={i} size={26} /><p style={{ fontWeight: 800, marginTop: 8 }}>{t}</p></div>
          ))}
        </div>
        <p className="container" style={{ maxWidth: 1040, marginTop: 10, fontSize: 13, fontStyle: "italic" }}>The four stages: fewer people at each step, but each one closer to buying.</p>
      </section>

      <section style={{ background: "var(--bg)", padding: "24px 5vw 80px" }}>
        <article style={{ ...serif, maxWidth: 680, margin: "0 auto", fontSize: 20, lineHeight: 1.7, color: "#26332d", display: "flex", flexDirection: "column", gap: 22 }}>
          <p><span style={{ float: "left", fontSize: 88, lineHeight: 0.8, fontWeight: 800, color: "var(--green)", padding: "8px 12px 0 0" }}>M</span>ost businesses in Addis Ababa don&apos;t have a visibility problem. They have a journey problem. People see the ad, scroll past, and never come back. Or they visit the page, like what they see, and can&apos;t find a way to get in touch.</p>
          <p>The fix is to plan for the whole journey, not just the first post. We break it into four stages and give each one a clear job.</p>

          <h2 style={h2}>1. Awareness: people discover you</h2>
          <p>Nobody buys from a business they&apos;ve never heard of. The first job is to put your name in front of the right people across the city, again and again, until they recognise it.</p>
          <div className="row" style={{ fontFamily: "var(--font-sans)", fontSize: 16, border: "2px solid var(--ink)", background: "#fff", padding: 24, gap: 20 }}>
            <div style={{ flex: "1 1 200px" }}><p style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".1em", color: "var(--gold-dark)" }}>FROM OUR WORK</p><p style={{ fontWeight: 700, color: "var(--ink)", marginTop: 6 }}>Maryland International College</p><p className="small">An awareness campaign across Addis Ababa</p></div>
            <div className="row" style={{ gap: 24 }}>
              <div><p style={{ ...serif, fontSize: 40, fontWeight: 800, color: "var(--green)", lineHeight: 1 }}>2.46M</p><p className="tiny">views in 7 days</p></div>
              <div><p style={{ ...serif, fontSize: 40, fontWeight: 800, color: "var(--green)", lineHeight: 1 }}>1.2M+</p><p className="tiny">people reached</p></div>
            </div>
          </div>

          <h2 style={h2}>2. Consideration: they start comparing you</h2>
          <p>Once people know your name, they look closer. This is where helpful content, real results and a clear offer matter. Your job is to answer the question every customer asks: why you, and not the shop next door?</p>
          <blockquote style={{ margin: "12px 0", padding: "8px 0 8px 28px", borderLeft: "4px solid var(--gold)", fontSize: 30, lineHeight: 1.3, fontWeight: 700, fontStyle: "italic", color: "var(--ink)" }}>Attention you can&apos;t turn into a conversation is just noise.</blockquote>

          <h2 style={h2}>3. Conversion: they contact you and buy</h2>
          <p>Interest fades fast. Make it effortless to act: a call button, a Telegram message, a booking link, a clear address. Every extra step loses people, so we remove as many as we can.</p>

          <h2 style={h2}>4. Retention: they come back and recommend you</h2>
          <p>Your cheapest new customer is an old one. Follow-ups and offers bring people back, and happy customers bring their friends. A monthly report shows you which of the four stages is working, and where to improve next.</p>

          <div className="stack" style={{ fontFamily: "var(--font-sans)", fontSize: 16, background: "var(--mint-2)", borderTop: "4px solid var(--green)", padding: 28, gap: 10, marginTop: 12 }}>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".1em", color: "var(--green)" }}>KEY TAKEAWAYS</p>
            {["Plan all four stages, not just the first post.", "Give people a clear reason to choose you.", "Make contacting you one tap away.", "Follow up, and measure every month."].map((t) => (
              <span key={t} className="row" style={{ gap: 10, color: "var(--ink)", flexWrap: "nowrap" }}><span style={{ color: "var(--green)", display: "flex" }}><Icon name="check" size={18} /></span>{t}</span>
            ))}
          </div>
        </article>
      </section>

      <section style={{ background: "var(--bg)", padding: "0 5vw 96px" }}>
        <div className="container card form-card row" style={{ maxWidth: 900, padding: "clamp(28px, 4vw, 48px)", gap: 32 }}>
          <div style={{ flex: "1 1 340px" }}>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".1em", color: "var(--gold-dark)" }}>WANT THIS DONE FOR YOU?</p>
            <p style={{ ...serif, fontSize: 34, fontWeight: 800, lineHeight: 1.1, color: "var(--ink)", marginTop: 8 }}>We&apos;ll run all four stages for your business.</p>
          </div>
          <div style={{ flex: "1 1 300px" }}><RequestCallForm source="Article: 4-step framework" /></div>
        </div>
      </section>
    </>
  );
}
