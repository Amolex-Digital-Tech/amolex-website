"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Icon } from "./Icon";
import { CallbackForm } from "./forms/CallbackForm";

const TICKER = [
  "2.46M views in 7 days · Maryland International College",
  "3.5M+ views in 3 months · Birhan Ethiopia Clinic",
  "15+ projects for Addis Ababa businesses",
  "95% client satisfaction · 24/7 support",
];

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
  const [tick, setTick] = useState(0);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const current = nav.find((n) => isActive(n.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTick((t) => (t + 1) % TICKER.length), 3500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <header className={`hdr${scrolled ? " hdr-scrolled" : ""}`}>
        <div className="hdr-bar">
          <Link href="/" aria-label="Amolex Digital Tech home" className="hdr-logo">
            <Image src="/logo.png" alt="Amolex Digital Tech" width={110} height={41} priority style={{ height: 41, width: "auto" }} />
          </Link>

          <div className="hdr-ticker" aria-live="off">
            <span className="dot" />
            <span className="hdr-ticker-window">
              <span className="hdr-ticker-track" style={{ transform: `translateY(-${tick * 100}%)` }}>
                {TICKER.map((t) => <span key={t}>{t}</span>)}
              </span>
            </span>
            <Link href="/portfolio" className="hdr-ticker-link">Proof <Icon name="arrow" size={14} /></Link>
          </div>

          <div className="hdr-actions">
            <a href={`tel:${site.phoneMain}`} className="hdr-phone" aria-label={`Call ${site.phones[0]}`}>
              <Icon name="phone" size={16} /> <span>{site.phones[0]}</span>
            </a>
            <Link href="/contact" className="btn btn-primary hdr-cta">Get your plan</Link>
            <button type="button" className="hdr-menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
              <span className="hdr-burger" aria-hidden="true"><i /><i /></span>
              <span className="hdr-menu-label">Menu</span>
              {current && <span className="hdr-where">{current.label}</span>}
            </button>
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
              <Link key={n.href} href={n.href} className={`menu-link${isActive(n.href) ? " on" : ""}`} aria-current={isActive(n.href) ? "page" : undefined} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}>
                <span className="menu-num">0{i + 1}</span>
                <span className="menu-name">{n.label}</span>
                <span className="menu-note">{LINK_NOTES[n.href]}</span>
              </Link>
            ))}
          </nav>
          <aside className="menu-side">
            <p className="menu-side-title">Talk to us</p>
            <a href={`tel:${site.phoneMain}`} className="menu-contact" tabIndex={open ? 0 : -1}><span className="tile tile-white"><Icon name="phone" size={22} /></span><span><small>Call or Telegram</small>{site.phones[0]}</span></a>
            <a href={`mailto:${site.email}`} className="menu-contact" tabIndex={open ? 0 : -1}><span className="tile tile-white"><Icon name="mail" size={22} /></span><span><small>Email</small>{site.email}</span></a>
            <p className="menu-contact"><span className="tile tile-white"><Icon name="pin" size={22} /></span><span><small>Office</small>{site.addressShort}</span></p>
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
