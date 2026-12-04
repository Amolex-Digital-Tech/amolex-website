import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/site";
import { Icon } from "./Icon";

export function Receipt({ p, rotate = 0, link = true }: { p: Project; rotate?: number; link?: boolean }) {
  const multi = p.logos.length > 1;
  return (
    <div className="receipt-wrap" style={{ transform: `rotate(${rotate}deg)` }}>
      <div className="receipt">
        <div className="between" style={{ alignItems: "center", minHeight: 48 }}>
          {p.logos.length ? (
            <div className="row" style={{ gap: 8, flexWrap: "nowrap" }}>
              {p.logos.map((l) => (
                <Image key={l} src={`/logos/${l}`} alt={multi ? "" : p.client} width={multi ? 72 : 140} height={multi ? 40 : 48} style={{ height: multi ? 40 : 48, width: "auto", maxWidth: multi ? 72 : 140, objectFit: "contain" }} />
              ))}
            </div>
          ) : (
            <span className="tile tile-gold" style={{ width: 48, height: 48 }}><Icon name="heart" size={22} /></span>
          )}
          <span className="tag">{p.tag}</span>
        </div>
        <p style={{ fontWeight: 800, color: "var(--ink)", fontSize: 18, lineHeight: 1.25 }}>{p.client}</p>
        <div className="dashed" />
        {p.rows.map(([a, b], i) => (
          <div key={i} className="receipt-row"><span>{a}</span><b>{b}</b></div>
        ))}
        <div className="dashed" />
        <div className="between" style={{ alignItems: "end" }}>
          <span style={{ fontWeight: 700, color: "var(--ink)" }}>{p.totalLabel}</span>
          <span style={{ fontSize: 36, fontWeight: 800, color: "var(--green)", letterSpacing: "-.03em", lineHeight: 1, whiteSpace: "nowrap" }}>{p.total}</span>
        </div>
        {link && (
          <Link href="/contact" className="row" style={{ gap: 6, fontWeight: 700, fontSize: 14, textDecoration: "none", marginTop: 4 }}>
            Get results like this <Icon name="arrow" size={14} />
          </Link>
        )}
      </div>
    </div>
  );
}
