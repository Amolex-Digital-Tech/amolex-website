"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Icon } from "./Icon";
import { CallbackForm } from "./forms/CallbackForm";
import { SocialLinks } from "./Social";

const LINK_NOTES: Record<string, string> = {
  "/": "Pick your number",
  "/about": "Founded by engineers",
  "/services": "Marketing, web, apps, AI",
  "/portfolio": "Read the receipts",
  "/blog": "Grow smarter",
  "/contact": "Get your growth plan",
};

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  const toTopIfHere = (href: string) => () => {
    if (href === path) { setOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };

  return (
    <>
      <header className={`hdr${scrolled ? " hdr-scrolled" : ""}`}>
        <div className="hdr-bar">
          <div className="hdr-inner">
          <Link href="/" aria-label="Amolex Digital Tech home" className="hdr-logo" onClick={toTopIfHere("/")}>
            <Image src="/logo.png" alt="Amolex Digital Tech" width={110} height={41} priority style={{ height: 41, width: "auto" }} />
          </Link>

          <nav aria-label="Main" className="hdr-nav">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={toTopIfHere(n.href)} className={`hdr-link${isActive(n.href) ? " on" : ""}`} aria-current={isActive(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hdr-actions">
            <button type="button" className="hdr-menu hdr-menu-open" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
              <span className="hdr-burger" aria-hidden="true"><i /><i /></span>
              <span className="hdr-menu-label">Menu</span>
            </button>
          </div>
          </div>
        </div>
      </header>

      <div id="site-menu" className={`menu${open ? " menu-open" : ""}`} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
        <div className="menu-top">
          <Image src="/logo-light.png" alt="Amolex Digital Tech" width={110} height={41} style={{ height: 41, width: "auto" }} />
          <button type="button" className="hdr-menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <Icon name="x" size={18} /> <span className="hdr-menu-label">Close</span>
          </button>
        </div>
        <div className="menu-body">
          <nav aria-label="Main" className="menu-links">
            {nav.map((n, i) => (
              <Link key={n.href} href={n.href} onClick={toTopIfHere(n.href)} className={`menu-link${isActive(n.href) ? " on" : ""}`} aria-current={isActive(n.href) ? "page" : undefined} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}>
                <span className="menu-num">0{i + 1}</span>
                <span className="menu-name">{n.label}</span>
                <span className="menu-note">{LINK_NOTES[n.href]}</span>
              </Link>
            ))}
          </nav>
          <aside className="menu-side">
            <p className="menu-side-title">Talk to us</p>
            <a href={`tel:${site.phoneMain}`} className="menu-contact" tabIndex={open ? 0 : -1}><span className="tile tile-white"><Icon name="phone" size={22} /></span><span><small>Call us</small>{site.phones[0]}</span></a>
            <a href={`mailto:${site.email}`} className="menu-contact" tabIndex={open ? 0 : -1}><span className="tile tile-white"><Icon name="mail" size={22} /></span><span><small>Email</small>{site.email.split("@")[0]}@<wbr />{site.email.split("@")[1]}</span></a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="menu-contact" tabIndex={open ? 0 : -1}><span className="tile tile-white"><Icon name="pin" size={22} /></span><span><small>Office · open in Maps</small>{site.addressShort}</span></a>
            <SocialLinks tone="dark" />
            <div className="menu-callback">
              <p style={{ color: "#fff", fontWeight: 700, marginBottom: 10 }}>Or leave your number. We&apos;ll call you.</p>
              <CallbackForm />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
