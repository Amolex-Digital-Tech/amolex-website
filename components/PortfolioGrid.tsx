"use client";

import { useState } from "react";
import { projects, type Project } from "@/lib/site";
import { Receipt } from "./Receipt";

const FILTERS: { id: "all" | Project["cat"]; name: string }[] = [
  { id: "all", name: "All" },
  { id: "marketing", name: "Marketing" },
  { id: "video", name: "Video and events" },
  { id: "website", name: "Websites" },
  { id: "branding", name: "Branding" },
];
const ROT = [-1.2, 0.8, -0.5, 1.1];

export function PortfolioGrid() {
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");
  const list = projects.filter((p) => f === "all" || p.cat === f);
  return (
    <div className="container stack" style={{ gap: 36 }}>
      <div className="between">
        <div className="stack" style={{ gap: 14 }}><span className="pill">Our work</span><h2 className="h2">Read the receipts</h2></div>
        <div className="row" style={{ gap: 8 }} role="group" aria-label="Filter projects">
          {FILTERS.map((x) => (
            <button key={x.id} type="button" className={`chip${x.id === f ? " on" : ""}`} aria-pressed={x.id === f} onClick={() => setF(x.id)}>{x.name}</button>
          ))}
        </div>
      </div>
      <div className="grid" style={{ ["--min" as string]: "300px", gap: "32px 24px", alignItems: "start", paddingTop: 8 }}>
        {list.map((p, i) => <Receipt key={p.client} p={p} rotate={ROT[i % 4]} />)}
      </div>
    </div>
  );
}
