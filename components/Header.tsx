"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="site-header">
      <div className="bar">
        <Link href="/" aria-label="Amolex Digital Tech home">
          <Image src="/logo.png" alt="Amolex Digital Tech" width={118} height={44} priority style={{ height: 44, width: "auto" }} />
        </Link>
        <nav aria-label="Main" className="site-nav">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={isActive(n.href) ? "active" : undefined} aria-current={isActive(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="row" style={{ marginLeft: "auto", gap: 8 }}>
          <a href={`tel:${site.phoneMain}`} className="icon-btn" aria-label={`Call ${site.phones[0]}`}>
            <Icon name="phone" size={18} />
          </a>
          <Link href="/contact" className="btn btn-primary header-cta" style={{ minHeight: 44, padding: "0 20px", fontSize: 15 }}>
            Get your plan <Icon name="arrow" size={16} />
          </Link>
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu" onClick={() => setOpen(!open)}>
            <Icon name={open ? "x" : "layers"} size={18} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="mobile-nav">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={isActive(n.href) ? "active" : undefined} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary" onClick={() => setOpen(false)}>
            Get your plan
          </Link>
        </nav>
      )}
    </header>
  );
}
