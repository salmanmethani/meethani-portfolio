// Single source of truth for the copy on the site.
// Items marked DRAFT still need Salman's confirmation.

export const profile = {
  name: "Salman Methani",
  role: "Senior Product Designer",
  company: "DigitalOcean (Cloudways)",
  location: "Karachi, Pakistan",
  timezone: "Asia/Karachi",
  years: 13,
  email: "salmanmethani@gmail.com",
  whatsappNumber: "923318103637",
  bookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1FQ7Y85xXdxVRIFwK1PdnKsmrqyISJocdEYihWaEv2Hwz_WQ79diviPFnil8zC7Q9XB8prHhWT",
  whatsappUrl: "https://wa.me/923318103637",
  linkedinUrl: "https://www.linkedin.com/in/salman-methani-41a152136/",
  recommendationsUrl:
    "https://www.linkedin.com/in/salman-methani-41a152136/details/recommendations/",
  instagramUrl: "https://www.instagram.com/salman.methani/",
};

export const navItems = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/lab", label: "Lab" },
  { href: "/contact", label: "Contact" },
];

export const scenes = [
  { id: "intro", label: "Intro" },
  { id: "origin", label: "Where it started" },
  { id: "journey", label: "Journey" },
  { id: "proof", label: "Proof" },
  { id: "work", label: "Selected work" },
  { id: "services", label: "How I can help" },
  { id: "words", label: "What people say" },
  { id: "next", label: "Get in touch" },
] as const;

// DRAFT: turning point, based on Shahmir Khan's recommendation.
export const origin = {
  heading: "It started with brands.",
  intro:
    "In 2013 I was a creative designer: logos, social posts, full campaigns. I learned to start with the brand's voice and the people it speaks to.",
  turn:
    "I joined Cloudways as a creative designer, making campaigns and social content. I kept ending up in UX discussions and user flows, and by BFCM 2022 I was a key player on the campaign. That's when I moved from making things look good to making them work.",
  skills: ["Logos", "Brand systems", "Social", "Campaigns", "Web", "Motion"],
};

export const journey = [
  { year: "2013", word: "Create", role: "Creative Designer", org: "Creomind Designs" },
  { year: "2016", word: "Lead", role: "Lead Creative Designer", org: "Brandians" },
  { year: "2020", word: "Brand", role: "Sr Web and Brand Designer", org: "Abtach" },
  { year: "2021", word: "UX", role: "Sr UI/UX Designer", org: "I3Media" },
  { year: "2022", word: "Product", role: "Sr Product Designer", org: "DigitalOcean (Cloudways)" },
  { year: "Now", word: "Build", role: "Designing and shipping with no-code and AI", org: "Side projects" },
];

export const brands = [
  "DigitalOcean",
  "Cloudways",
  "I3Media",
  "Abtach",
  "Brandians",
  "Creomind Designs",
];

export const stats = [
  { value: "13", label: "Years designing" },
  { value: "3", label: "Cloudways product launches" },
  { value: "5", label: "Teams across agency and SaaS" },
];

export type ProjectAccent = "azure" | "ginger" | "sage" | "blush" | "butter" | "cassis";

// Literal class names so Tailwind generates them.
export const accentClasses: Record<ProjectAccent, string> = {
  azure: "bg-azure text-ink",
  ginger: "bg-signal text-ink",
  sage: "bg-sage text-ink",
  blush: "bg-blush text-ink",
  butter: "bg-butter text-ink",
  cassis: "bg-cassis text-night-text",
};

export type Project = {
  slug: string;
  tag: "Product" | "Campaign" | "Web";
  title: string;
  summary: string;
  role: string;
  year: string;
  team: string;
  isProtected?: boolean;
  // Complementary colour that ties the project together across the site.
  accent: ProjectAccent;
  // Case study body. TODO(Salman): replace placeholders with real problem, decisions and results.
  problem: string;
  decisions: string[];
  outcome: string;
  learned: string;
};

const TODO = "Details coming soon.";

export const projects: Project[] = [
  {
    slug: "cloudways-platform",
    accent: "azure",
    tag: "Product",
    title: "Cloudways platform",
    summary:
      "Unified UI, a complete rethink of the Cloudways platform interface, plus Cloudways Autonomous and AI Copilot.",
    role: "Product designer",
    year: "2022 to now",
    team: "Design, product and engineering at DigitalOcean (Cloudways)",
    isProtected: true,
    problem:
      "Cloudways had grown feature by feature, and the platform interface no longer felt like one product. New launches like Autonomous and AI Copilot needed new flows and a clearer information architecture.",
    decisions: [
      "Unified UI: one navigation model and design language across the whole platform.",
      "Cloudways Autonomous: new user flows for a managed, auto-scaling hosting product.",
      "Cloudways AI Copilot: designing how an AI assistant explains and fixes server issues.",
    ],
    outcome: TODO,
    learned: TODO,
  },
  {
    slug: "bfcm-prepathon",
    accent: "ginger",
    tag: "Campaign",
    title: "BFCM and Prepathon",
    summary:
      "Black Friday campaigns and the Prepathon virtual events for Cloudways, from concept to every touchpoint.",
    role: "Lead designer",
    year: "2022",
    team: "Marketing, social and product teams at Cloudways",
    problem: TODO,
    decisions: [TODO],
    outcome: TODO,
    learned: TODO,
  },
  {
    slug: "ecommerce-website",
    accent: "sage",
    tag: "Web",
    title: "Ecommerce website",
    summary: "An online store designed and built end to end. Details coming soon.",
    role: "Designer and builder",
    year: "TBC",
    team: "Solo",
    problem: TODO,
    decisions: [TODO],
    outcome: TODO,
    learned: TODO,
  },
];

export const about = {
  intro:
    "I'm Salman, a Senior Product Designer at DigitalOcean (Cloudways), based in Karachi. I started in brand and campaign design in 2013 and crossed into product design at Cloudways.",
  paragraphs: [
    "For years I designed logos, social content and full campaigns at agencies like Creomind, Brandians and Abtach. I learned to start with the brand's voice and the people it speaks to.",
    "At Cloudways I joined as a creative designer, but I kept ending up in UX discussions and user flows. Today I design the platform itself, including Unified UI, Cloudways Autonomous and AI Copilot.",
    "I still like making things with my own hands. I build websites with no-code tools and use AI to prototype and ship faster.",
  ],
  facts: [
    { label: "Role", value: "Senior Product Designer, DigitalOcean (Cloudways)" },
    { label: "Experience", value: "13 years, since 2013" },
    { label: "Based in", value: "Karachi, Pakistan, working worldwide" },
    { label: "Focus", value: "Product design, UX, branding, no-code and AI" },
    { label: "Background", value: "Agency, brand and SaaS product teams" },
  ],
};

export const faq = [
  {
    q: "Do you take freelance work alongside your full-time role?",
    a: "Yes, a few projects at a time. Book a call and we'll see if the timing works.",
  },
  {
    q: "How does a project start?",
    a: "With a 30-minute call. If we're a fit, I send a short brief with scope, timeline and price.",
  },
  {
    q: "Can you build the website as well as design it?",
    a: "Yes. I build marketing sites with no-code tools, so you can update them yourself after launch.",
  },
  {
    q: "Which time zones do you work with?",
    a: "I'm in Karachi (UTC+5) and work with teams in Europe, the Middle East and North America.",
  },
];

export const labItems = [
  { kind: "Templates", text: "Website templates I've designed and built." },
  { kind: "GitHub", text: "Small open-source tools and experiments." },
  { kind: "Automation guides", text: "Step-by-step guides for no-code and AI workflows." },
];

export const services = [
  {
    id: "product",
    problem: "My product confuses people.",
    name: "Product design and UX",
    youGet: "Flows and screens your developers can build, tested with real users.",
  },
  {
    id: "branding",
    problem: "I need a brand people remember.",
    name: "Branding",
    youGet: "A logo, colours, type and the rules to use them.",
  },
  {
    id: "websites",
    problem: "I need a website live, fast.",
    name: "No-code websites",
    youGet: "A live site you can update yourself.",
  },
  {
    id: "campaigns",
    problem: "I'm launching and need it to look right.",
    name: "Campaign and marketing design",
    youGet: "Launch visuals, social and landing pages that match.",
  },
];

export const process = [
  { step: "Book a call", text: "We talk through your goal and whether I'm the right fit." },
  { step: "Brief", text: "Scope, timeline and deliverables, agreed in writing." },
  { step: "Design", text: "I design, share early and refine with your feedback." },
  { step: "Deliver", text: "Final files, a live build or a clean handoff to your developers." },
];

export const testimonials = [
  {
    quote:
      "He didn't just make things look good, he understood the 'why' behind every decision.",
    name: "Muhammad Saad Khan",
    title: "Ex-Director, DigitalOcean (Cloudways)",
    relation: "Senior colleague",
  },
  {
    quote: "He never approached design as just making screens look good.",
    name: "Shahmir Khan",
    title: "Senior Product Designer and Design Manager",
    relation: "Managed Salman at Cloudways",
  },
  {
    quote:
      "Every time I used to see my design tickets landed in Salman's bucket, it gave me a sense of relief.",
    name: "Fatima M. Hussain",
    title: "B2B Marketing, ex-Cloudways (DigitalOcean)",
    relation: "Same team",
  },
  {
    quote: "One of the finest designers I've worked with.",
    name: "Jibran Syed",
    title: "AI Solutions and Growth Consultant",
    relation: "Managed Salman at Brandians",
  },
  {
    quote:
      "Salman's ability to consistently ask the right questions demonstrates his insightful thinking.",
    name: "Hoor Durrani",
    title: "Leading creative, Ahya Technologies",
    relation: "Same team",
  },
  {
    quote: "He consistently proved himself to be an outstanding designer.",
    name: "Bilal Qureshi",
    title: "Founder and CEO, Black Buck Designs",
    relation: "Same team",
  },
];
