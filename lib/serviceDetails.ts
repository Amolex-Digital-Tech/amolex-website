// Text for the individual service pages (/services/<slug>).
// Each page is built from this list by app/services/[slug]/page.tsx.
// Only facts that are already on the site are used here: no prices, no invented results.

export type ServiceDetail = {
  slug: string;
  name: string;
  icon: string;
  /** Page title for Google (the site adds "| Amolex Digital Tech"). */
  title: string;
  /** About 150 characters, shown under the title in Google. */
  description: string;
  h1: string;
  intro: string;
  forWho: string[];
  included: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** Client name of a project in lib/site.ts that truly matches this service. */
  project?: string;
  related: string[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    icon: "megaphone",
    title: "Digital Marketing Services in Addis Ababa",
    description:
      "Social media, ads and video for businesses in Addis Ababa, with a view target agreed before we start and a plain-language report every month.",
    h1: "Digital marketing in Addis Ababa that brings real customers",
    intro:
      "Social media, paid ads and video that put your business in front of the right people in Addis Ababa. We agree a view target with you before we start, then report every month on how close we are.",
    forWho: [
      "Businesses that post regularly but get few calls or messages from it",
      "Schools, clinics, shops and service companies that want more people in Addis to know their name",
      "Owners who want to see clear numbers instead of guessing whether marketing works",
    ],
    included: [
      "A marketing plan with a view target agreed up front",
      "Social media content: posts, short videos and stories",
      "Targeted ad campaigns across the platforms your customers use",
      "Video production when your campaign needs it",
      "A monthly report and a 3-month summary in plain language",
    ],
    steps: [
      { title: "Talk", text: "You tell us what you sell, who buys it and what you want to grow." },
      { title: "Agree the target", text: "We match a plan to your budget and agree the number of views before we start." },
      { title: "Launch", text: "We create the content and run the campaigns, and you approve what goes out." },
      { title: "Report and improve", text: "Every month you see reach, inquiries and results, and we adjust what is not working." },
    ],
    faqs: [
      { q: "How is my plan priced?", a: "Your budget sets your target. We match the plan to your business and agree the number before we start." },
      { q: "What if you don't hit the number?", a: "The target is agreed with you before we start and reported every month, so you always see exactly where it stands. Ask us how we handle a shortfall in your plan." },
      { q: "Which platforms do you use?", a: "The ones your customers actually use. We choose them with you when we plan the campaign." },
      { q: "How will I see results?", a: "A monthly report and a 3-month summary showing reach, inquiries and outcomes, in plain language." },
    ],
    project: "Maryland International College",
    related: ["branding", "web-development", "ecommerce"],
  },
  {
    slug: "web-development",
    name: "Web Development",
    icon: "globe",
    title: "Web Development Company in Addis Ababa",
    description:
      "Fast, modern websites for businesses in Addis Ababa, built to turn visitors into calls and messages, with easy ways for customers to reach you.",
    h1: "Web development in Addis Ababa: websites that bring inquiries",
    intro:
      "A fast, modern website built around your brand, with one clear job: turning visitors into calls, messages and visits. Built by engineers in Addis Ababa who also run marketing, so the site works with your campaigns.",
    forWho: [
      "Businesses without a website, or with one that looks out of date",
      "Clinics, schools and service companies that want customers to find their details and contact them quickly",
      "Anyone running ads who needs a page that turns clicks into inquiries",
    ],
    included: [
      "A website designed around your brand and your customers",
      "Fast loading on phones as well as computers",
      "Clear contact buttons: call, Telegram, email and directions",
      "Search-friendly structure so Google understands your pages",
      "Forms that send inquiries straight to you",
    ],
    steps: [
      { title: "Talk", text: "We learn what your customers need to see before they contact you." },
      { title: "Plan the pages", text: "We agree the pages, the content and the main action on each one." },
      { title: "Design and build", text: "We design, build and test the site on phones and computers." },
      { title: "Launch and improve", text: "We put it live, connect your domain and keep improving it with you." },
    ],
    faqs: [
      { q: "Can you also market the website?", a: "Yes. Marketing, websites, apps and AI are under one roof, so the site and your campaigns are planned together." },
      { q: "Will it work on phones?", a: "Yes. Every site is built and tested for phones first, because that is how most of your customers will see it." },
      { q: "Can I update the text myself later?", a: "Tell us how you want to manage it and we will plan the site around that before we build." },
    ],
    project: "Hibir Speciality Dental Clinic",
    related: ["digital-marketing", "ecommerce", "mobile-apps"],
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    icon: "phoneApp",
    title: "Mobile App Development in Addis Ababa",
    description:
      "Custom Android and iOS apps for businesses in Addis Ababa, planned around what your customers need and built by an engineer-founded team.",
    h1: "Mobile app development in Addis Ababa",
    intro:
      "Custom Android and iOS apps that put your business in your customers' pockets. We start with what your customers need to do, then design and build an app that makes it simple.",
    forWho: [
      "Businesses whose customers order, book or check information often",
      "Companies that want to replace paper or spreadsheets with an app for their staff",
      "Founders with an app idea who need an engineering team to build it",
    ],
    included: [
      "Planning: what the app must do first, and what can wait",
      "Screen design that is easy to use",
      "Android and iOS development",
      "A system behind the app to store and manage your data",
      "Testing before launch",
    ],
    steps: [
      { title: "Talk", text: "You explain the problem the app should solve and who will use it." },
      { title: "Plan", text: "We agree the first version: the screens, the features and what comes later." },
      { title: "Design and build", text: "We design the screens, build the app and test it on real phones." },
      { title: "Launch and improve", text: "We help you launch it and improve it based on how people use it." },
    ],
    faqs: [
      { q: "Do you build for both Android and iOS?", a: "Yes. We build custom apps for Android and iOS." },
      { q: "Can you also build the system behind the app?", a: "Yes. Our team includes software and database specialists, so the app and the system behind it are built together." },
      { q: "Can you help people find the app after launch?", a: "Yes. Our marketing team can plan a campaign to get the app in front of the right people." },
    ],
    related: ["web-development", "ai-automation", "ecommerce"],
  },
  {
    slug: "branding",
    name: "Branding",
    icon: "star",
    title: "Branding Agency in Addis Ababa",
    description:
      "Logos, colours and brand identity for businesses in Addis Ababa. Look like a business people trust, with a brand that works online and in person.",
    h1: "Branding in Addis Ababa: look like a business people trust",
    intro:
      "A clear brand identity, from your logo and colours to how your posts and signs look, so customers remember you and trust you before they ever call.",
    forWho: [
      "New businesses that need a name, a logo and a look",
      "Established businesses whose look no longer matches the quality of their work",
      "Companies about to launch marketing that want every post to look consistent",
    ],
    included: [
      "Logo and brand identity",
      "Colours and fonts that work together",
      "Templates for social media posts",
      "Simple brand guidelines so everyone uses the brand the same way",
    ],
    steps: [
      { title: "Talk", text: "We learn about your business, your customers and what makes you different." },
      { title: "Explore", text: "We present design directions and agree one with you." },
      { title: "Design", text: "We build the full identity and the templates you will use every day." },
      { title: "Hand over", text: "You receive the files and simple guidelines, ready to use." },
    ],
    faqs: [
      { q: "How long does branding take?", a: "It depends on the project. For Lunar Architectures and Interiors and for DNA Techs, we went from brief to finished brand in 15 days." },
      { q: "Can you use the new brand in our marketing?", a: "Yes. Our marketing team can carry the new brand straight into your social media and campaigns." },
      { q: "Do I own the final files?", a: "Ask us when we plan your project and we will agree exactly what you receive." },
    ],
    project: "Lunar Architectures and Interiors",
    related: ["digital-marketing", "web-development", "ecommerce"],
  },
  {
    slug: "ecommerce",
    name: "E-Commerce",
    icon: "cart",
    title: "E-Commerce Website Development in Addis Ababa",
    description:
      "Online stores for businesses in Addis Ababa: show your products, take orders and sell day and night, with marketing that brings buyers to the shop.",
    h1: "E-commerce in Addis Ababa: sell online, day and night",
    intro:
      "A secure online store built for smooth shopping, so customers can browse your products and order at any hour. We can also run the marketing that brings buyers to it.",
    forWho: [
      "Shops that sell through social media messages and want an easier way to take orders",
      "Businesses with many products that customers want to browse",
      "Brands that want to reach customers across Addis Ababa, not only near their shop",
    ],
    included: [
      "An online store designed around your products",
      "Product pages, a cart and a simple checkout",
      "Order notifications so you never miss a sale",
      "Phone-friendly design for shopping on the go",
      "Marketing to bring buyers to the store, if you want it",
    ],
    steps: [
      { title: "Talk", text: "We learn what you sell, how you take payment and how you deliver." },
      { title: "Plan the store", text: "We agree the products, the categories and the buying steps." },
      { title: "Build and test", text: "We build the store and test every step of ordering." },
      { title: "Launch and sell", text: "We put it live and help you bring the first customers in." },
    ],
    faqs: [
      { q: "Can customers order from their phones?", a: "Yes. The store is built for phones first, because that is where most people shop." },
      { q: "Can you bring customers to the store?", a: "Yes. Our digital marketing team can run campaigns that send buyers straight to your products." },
      { q: "Which payment and delivery options can I offer?", a: "Tell us how you take payment and deliver today, and we will plan the store around it." },
    ],
    related: ["digital-marketing", "web-development", "mobile-apps"],
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    icon: "cpu",
    title: "AI Automation Services in Addis Ababa",
    description:
      "AI automation for businesses in Addis Ababa: let software handle repetitive work like answering common questions and sorting inquiries, so your team saves time.",
    h1: "AI automation in Addis Ababa: let software do the repetitive work",
    intro:
      "Intelligent automation that takes repetitive work off your team, from answering common customer questions to sorting inquiries and preparing reports, so people can focus on the work that needs them.",
    forWho: [
      "Teams that answer the same customer questions every day",
      "Businesses that copy information between spreadsheets, messages and systems by hand",
      "Managers who want faster reports to make decisions",
    ],
    included: [
      "A review of where your team loses time to repetitive work",
      "Automations built around the tools you already use",
      "AI assistants for common customer questions, where they fit",
      "Testing with your team before anything goes live",
    ],
    steps: [
      { title: "Talk", text: "We look at your daily work and find the tasks that repeat." },
      { title: "Choose", text: "We agree which tasks to automate first, starting where it saves the most time." },
      { title: "Build and test", text: "We build the automation and test it with your team." },
      { title: "Launch and improve", text: "We switch it on and keep improving it as your work changes." },
    ],
    faqs: [
      { q: "Will AI replace my staff?", a: "The goal is to take repetitive tasks off your team so they can spend their time on customers and decisions." },
      { q: "Do we need new software?", a: "Not always. Where possible, we build around the tools you already use." },
      { q: "Is it hard for my team to use?", a: "We test every automation with your team before it goes live, so it fits how they already work." },
    ],
    related: ["mobile-apps", "web-development", "digital-marketing"],
  },
];

export const getServiceDetail = (slug: string) => serviceDetails.find((s) => s.slug === slug);

/** Link for a service by its name; services without their own page go to /contact. */
export const serviceHref = (name: string) => {
  const s = serviceDetails.find((d) => d.name.toLowerCase() === name.toLowerCase());
  return s ? `/services/${s.slug}` : "/contact";
};
