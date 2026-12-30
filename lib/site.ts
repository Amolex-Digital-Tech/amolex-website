// All site content lives here so it can be edited in one place.

export const site = {
  name: "Amolex Digital Tech",
  url: "https://www.amolexdigitaltech.com",
  description:
    "Amolex Digital Tech is a digital marketing agency in Addis Ababa. We agree a view target before we start and report on it every month. Call +251 987 199 362.",
  email: "contact@amolexdigitaltech.com",
  phones: ["+251 987 199 362", "+251 907 192 311", "+251 974 238 620"],
  phoneMain: "+251987199362",
  address: "Amhara Bank HQ Building (ORDA Building), 15th Floor, Legehar, Addis Ababa, Ethiopia",
  addressShort: "ORDA Building, 15th Floor, Legehar",
  // Opens Google Maps (app on phones) at the office
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Amhara+Bank+Headquarters+ORDA+Building%2C+Legehar%2C+Addis+Ababa",
  mapsEmbed: "https://www.google.com/maps?q=Amhara+Bank+Headquarters+ORDA+Building,+Legehar,+Addis+Ababa&output=embed",
  // Opens a Telegram chat with the main number
  telegramChat: "https://t.me/+251987199362",
};

/** Turns "+251 987 199 362" into a working "tel:+251987199362" link. */
export const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// Social media pages. Change a link here and it updates everywhere on the site.
// confirmed: true = an Amolex profile page, listed for Google in the "sameAs" data in app/layout.tsx.
export const socials = [
  { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/profile.php?id=61564791870925", confirmed: true },
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/p/DVYtTOCDAux/", confirmed: false }, // TODO: replace with the profile link, e.g. https://www.instagram.com/<username>/
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/107979125/", confirmed: true },
  { name: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@ghion_marketing", confirmed: false }, // TODO: confirm this is the right account
  { name: "Telegram", icon: "telegram", href: "https://t.me/ghion_marketing", confirmed: false }, // TODO: confirm this is the right channel
] as const;

// Google review link for the "Review us on Google" button. Leave empty to hide the button.
export const googleReviewUrl = "";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const clients = [
  { file: "maryland.png", name: "Maryland International College" },
  { file: "lunar.png", name: "Lunar Interiors" },
  { file: "kohler.png", name: "Kohler, powered by Ethioder" },
  { file: "majestic.png", name: "Majestic Trading PLC" },
  { file: "leadwell.png", name: "Leadwell Education" },
  { file: "dna.png", name: "Data Neutral Analysis Technologies" },
  { file: "baijia.png", name: "Baijia, powered by Ethioder" },
  { file: "hibir.png", name: "Hibir Speciality Dental Clinic" },
  { file: "loft.png", name: "Loft Hotel Apartment" },
  { file: "ghion.png", name: "Ghion Marketing Solutions" },
  { file: "pestan.png", name: "Pestan, powered by Ethioder" },
  { file: "alx.png", name: "ALX Ethiopia" },
  { file: "jgud.png", name: "JGUD Auto Spareparts" },
  { file: "birhan.png", name: "Birhan Ethiopia Clinic" },
];

export const stats = {
  projects: "15+",
  years: "2+",
  satisfaction: "95%",
  support: "24/7",
};

export const testimonials = [
  {
    logo: "majestic.png",
    quote:
      "Working with Amolex Digital Tech has transformed how we connect with our audience. Their creative content and strategic campaigns significantly boosted our online presence and engagement.",
    name: "Majestic Trading PLC",
    role: "Client · Interior design and furniture",
  },
  {
    logo: "dna.png",
    quote:
      "Partnering with Amolex Digital Tech allowed us to provide data-driven insights that shaped impactful marketing and branding strategies. Their professionalism and results-driven approach make collaboration seamless.",
    name: "Jalene T. Chali",
    role: "DNA Tech · Data and analytics partner",
  },
];

export type Project = {
  cat: "marketing" | "video" | "website" | "branding";
  client: string;
  tag: string;
  rows: [string, string][];
  totalLabel: string;
  total: string;
  logos: string[];
};

export const projects: Project[] = [
  { cat: "marketing", client: "Birhan Ethiopia Clinic", tag: "Healthcare", rows: [["Engagement", "3 months"], ["Service", "Social media"], ["Content", "Helpful posts"]], totalLabel: "Total views", total: "3.5M+", logos: ["birhan.png"] },
  { cat: "marketing", client: "Maryland International College", tag: "Education", rows: [["Campaign length", "7 days"], ["People reached", "1.2M+"], ["Clicked to learn more", "147"]], totalLabel: "Total views", total: "2.46M", logos: ["maryland.png"] },
  { cat: "video", client: "Kohler, Baijia and Pestan, powered by Ethioder", tag: "Video", rows: [["Service", "Full video production"], ["Purpose", "Brand promotion"]], totalLabel: "Brands", total: "3", logos: ["kohler.png", "baijia.png", "pestan.png"] },
  { cat: "video", client: "Leadwell Education", tag: "Events", rows: [["Service", "Event production"], ["Service", "Digital marketing"]], totalLabel: "Services", total: "2", logos: ["leadwell.png"] },
  { cat: "website", client: "Hibir Speciality Dental Clinic", tag: "Website", rows: [["Service", "Website development"], ["Service", "Digital marketing"]], totalLabel: "Services", total: "2", logos: ["hibir.png"] },
  { cat: "marketing", client: "Majestic Trading PLC", tag: "Social media", rows: [["Service", "Social media"], ["Service", "Targeted campaigns"]], totalLabel: "Partnership", total: "4 months", logos: ["majestic.png"] },
  { cat: "marketing", client: "Lunar Interiors", tag: "Social media", rows: [["Service", "Social media"], ["Goal", "Brand awareness"]], totalLabel: "Engagement", total: "3 months", logos: ["lunar.png"] },
  { cat: "branding", client: "Lunar Architectures and Interiors", tag: "Branding", rows: [["Service", "Brand identity"]], totalLabel: "Brief to brand", total: "15 days", logos: ["lunar.png"] },
  { cat: "branding", client: "DNA Techs", tag: "Branding", rows: [["Service", "Branding package"], ["Also", "Data partner"]], totalLabel: "Branding sprint", total: "15 days", logos: ["dna.png"] },
];

// slug: the service has its own page at /services/<slug>; otherwise it links to /contact.
export const services = [
  { key: "web", slug: "web-development", icon: "globe", name: "Web Development", line: "A website that brings inquiries" },
  { key: "app", slug: "mobile-apps", icon: "phoneApp", name: "Mobile Apps", line: "Your business in their pocket" },
  { key: "branding", slug: "branding", icon: "star", name: "Branding", line: "Look like a business people trust" },
  { key: "uiux", slug: undefined, icon: "layout", name: "UI/UX Design", line: "Make it easy to use" },
  { key: "ecom", slug: "ecommerce", icon: "cart", name: "E-Commerce", line: "Sell online, day and night" },
  { key: "software", slug: undefined, icon: "server", name: "Software & Systems", line: "Systems that run your operations" },
  { key: "ai", slug: "ai-automation", icon: "cpu", name: "AI Automation", line: "Let machines do the repetitive work" },
  { key: "mech", slug: undefined, icon: "cog", name: "Mechanical Design", line: "Engineering design for products" },
] as const;

export const team = [
  { initials: "TA", name: "Tewodros Abrham", role: "Chief Executive Officer" },
  { initials: "NK", name: "Natnael Kibatu", role: "Chief Creative Officer" },
  { initials: "KB", name: "Kebron Belay", role: "Project Manager" },
  { initials: "BW", name: "Biniyam Wondimu", role: "Systems & Database Specialist" },
  { initials: "SM", name: "Selamawit Mesfin", role: "Full-stack Developer" },
  { initials: "SG", name: "Samrawit Getachew", role: "Social Media Strategist" },
  { initials: "DA", name: "Daniel Abebe", role: "Video Editor & Designer" },
  { initials: "YF", name: "Yordanos Fanuel", role: "Cinematographer & Content" },
];

export const posts = [
  {
    slug: "4-step-marketing-framework",
    category: "Strategy",
    title: "The 4-step framework we use to turn audiences into loyal customers",
    summary: "Awareness, consideration, conversion, retention. What to do at each stage.",
    minutes: 2,
    published: undefined as string | undefined,
    icon: "chart",
  },
  {
    slug: "brand-awareness-lead-generation",
    category: "Lead generation",
    title: "How brand awareness fuels better lead generation",
    summary: "Why the businesses people already recognise get more, and better, inquiries.",
    minutes: 5,
    published: "2026-12-30" as string | undefined,
    icon: "eye",
  },
  {
    slug: "choose-digital-marketing-company-ethiopia",
    category: "Digital marketing",
    title: "How to choose the best digital marketing company in Ethiopia",
    summary: "The questions to ask, the results to expect, and the warning signs to watch for.",
    minutes: 6,
    published: "2026-12-30" as string | undefined,
    icon: "search",
  },
] as const;

export const industries = ["Education", "Healthcare", "Retail", "Real estate", "Restaurants", "Services"];
