// Line icons used across the site (24×24, stroke = currentColor).
type El = ["p", string] | ["c", number, number, number] | ["r", number, number, number, number, number];

const ICONS: Record<string, El[]> = {
  megaphone: [["p", "m3 11 18-5v12L3 14v-3z"], ["p", "M11.6 16.8a3 3 0 1 1-5.8-1.6"]],
  globe: [["c", 12, 12, 10], ["p", "M2 12h20"], ["p", "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"]],
  phoneApp: [["r", 5, 2, 14, 20, 2], ["p", "M12 18h.01"]],
  star: [["p", "M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z"]],
  cart: [["c", 8, 21, 1], ["c", 19, 21, 1], ["p", "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"]],
  cpu: [["r", 4, 4, 16, 16, 2], ["r", 9, 9, 6, 6, 1], ["p", "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"]],
  layout: [["r", 3, 3, 18, 18, 2], ["p", "M3 9h18M9 21V9"]],
  server: [["r", 2, 2, 20, 8, 2], ["r", 2, 14, 20, 8, 2], ["p", "M6 6h.01M6 18h.01"]],
  cog: [["c", 12, 12, 3], ["p", "M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"]],
  target: [["c", 12, 12, 10], ["c", 12, 12, 6], ["c", 12, 12, 2]],
  trend: [["p", "M22 7 13.5 15.5 8.5 10.5 2 17"], ["p", "M16 7h6v6"]],
  users: [["p", "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"], ["c", 9, 7, 4], ["p", "M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"]],
  chart: [["p", "M3 3v18h18"], ["p", "M18 17V9M13 17V5M8 17v-3"]],
  check: [["p", "M20 6 9 17l-5-5"]],
  x: [["p", "M18 6 6 18M6 6l12 12"]],
  arrow: [["p", "M5 12h14M12 5l7 7-7 7"]],
  phone: [["p", "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"]],
  mail: [["r", 2, 4, 20, 16, 2], ["p", "m22 7-10 5L2 7"]],
  pin: [["p", "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"], ["c", 12, 10, 3]],
  cap: [["p", "M22 10 12 5 2 10l10 5 10-5z"], ["p", "M6 12v5c3 3 9 3 12 0v-5"]],
  bag: [["p", "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"], ["p", "M3 6h18"], ["p", "M16 10a4 4 0 0 1-8 0"]],
  building: [["r", 4, 2, 16, 20, 2], ["p", "M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"]],
  utensils: [["p", "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"]],
  briefcase: [["r", 2, 7, 20, 14, 2], ["p", "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"]],
  heart: [["p", "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"]],
  shield: [["p", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"]],
  zap: [["p", "M13 2 3 14h9l-1 8 10-12h-9l1-8z"]],
  clock: [["c", 12, 12, 10], ["p", "M12 6v6l4 2"]],
  eye: [["p", "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"], ["c", 12, 12, 3]],
  msg: [["p", "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"]],
  layers: [["p", "m12 2 10 5-10 5L2 7z"], ["p", "m2 17 10 5 10-5"], ["p", "m2 12 10 5 10-5"]],
  search: [["c", 11, 11, 8], ["p", "m21 21-4.3-4.3"]],
  bulb: [["p", "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"]],
  award: [["c", 12, 8, 6], ["p", "M15.5 13 17 22l-5-3-5 3 1.5-9"]],
  refresh: [["p", "M21 12a9 9 0 1 1-3-6.7L21 8"], ["p", "M21 3v5h-5"]],
  send: [["p", "m22 2-7 20-4-9-9-4z"], ["p", "M22 2 11 13"]],
  book: [["p", "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"], ["p", "M20 17v5H6.5a2.5 2.5 0 0 1 0-5"]],
};

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const els = ICONS[name] ?? [];
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {els.map((e, i) =>
        e[0] === "p" ? <path key={i} d={e[1]} /> : e[0] === "c" ? <circle key={i} cx={e[1]} cy={e[2]} r={e[3]} /> : <rect key={i} x={e[1]} y={e[2]} width={e[3]} height={e[4]} rx={e[5]} />
      )}
    </svg>
  );
}

export function Tile({ name, tone = "green" }: { name: string; tone?: "green" | "gold" | "white" | "dark" }) {
  return (
    <span className={`tile tile-${tone}`}>
      <Icon name={name} size={24} />
    </span>
  );
}
