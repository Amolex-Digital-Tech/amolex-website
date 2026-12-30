import Link from "next/link";
import { googleReviewUrl, site } from "@/lib/site";
import { Icon } from "./Icon";
import { SocialLinks } from "./Social";
import { CallbackForm } from "./forms/CallbackForm";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 48, justifyContent: "space-between" }}>
          <div className="stack" style={{ flex: "1 1 360px", maxWidth: 460, gap: 20 }}>
            <p style={{ fontSize: 30, fontWeight: 800, color: "#fff", lineHeight: 1.15, letterSpacing: "-.02em" }}>Ready to grow? Let&apos;s agree your target.</p>
            <p>Result-based digital marketing and technology, founded by engineers in Addis Ababa.</p>
            <CallbackForm />
          </div>
          <div style={{ flex: "2 1 520px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 32 }}>
            <div className="stack" style={{ gap: 12 }}>
              <p className="footer-title">Company</p>
              <Link href="/about">About us</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <p className="footer-title">Services</p>
              <Link href="/services/digital-marketing">Digital marketing</Link>
              <Link href="/services/web-development">Web development</Link>
              <Link href="/services/mobile-apps">Mobile apps</Link>
              <Link href="/services/branding">Branding</Link>
              <Link href="/services/ecommerce">E-commerce</Link>
              <Link href="/services/ai-automation">AI automation</Link>
              <Link href="/services#plans">Growth plans</Link>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <p className="footer-title">Contact</p>
              <a href={`tel:${site.phoneMain}`} className="row" style={{ gap: 8 }}><Icon name="phone" size={16} /> {site.phones[0]}</a>
              <a href={`mailto:${site.email}`} className="row" style={{ gap: 8, flexWrap: "nowrap", alignItems: "flex-start" }}><span style={{ display: "flex", flex: "none", marginTop: 3 }}><Icon name="mail" size={16} /></span><span>{site.email.split("@")[0]}@<wbr />{site.email.split("@")[1]}</span></a>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="row" style={{ gap: 8, alignItems: "flex-start", flexWrap: "nowrap" }}><Icon name="pin" size={16} /> {site.addressShort}</a>
              <div style={{ marginTop: 8 }}><SocialLinks tone="dark" size={16} compact /></div>
              {googleReviewUrl && (
                <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer" className="row" style={{ gap: 8 }}><Icon name="star" size={16} /> Review us on Google</a>
              )}
            </div>
          </div>
        </div>
        <div className="container" style={{ marginTop: 48, padding: "20px 0", borderTop: "1px solid rgba(255,255,255,.1)", display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", fontSize: 14 }}>
          <p>© {new Date().getFullYear()} Amolex Digital Tech. All rights reserved.</p>
          <p className="row" style={{ gap: 8 }}><span className="dot" style={{ background: "#4ade80" }} /> 24/7 client support</p>
        </div>
        <p aria-hidden="true" className="container wordmark">amolex</p>
      </div>
    </footer>
  );
}
