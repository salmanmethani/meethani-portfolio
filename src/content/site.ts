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
  bookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1FQ7Y85xXdxVRIFwK1PdnKsmrqyISJocdEYihWaEv2Hwz_WQ79diviPFnil8zC7Q9XB8prHhWT",
  whatsappUrl: "https://wa.me/923318103637",
  linkedinUrl: "https://www.linkedin.com/in/salman-methani-41a152136/",
  recommendationsUrl:
    "https://www.linkedin.com/in/salman-methani-41a152136/details/recommendations/",
  instagramUrl: "https://www.instagram.com/salman.methani/",
};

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

export type Project = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  role: string;
  isProtected?: boolean;
};

// Summaries are placeholders until Salman sends problem, role and result.
export const projects: Project[] = [
  {
    slug: "cloudways-platform",
    tag: "Product",
    title: "Cloudways platform",
    summary:
      "Unified UI, a complete rethink of the Cloudways platform interface, plus Cloudways Autonomous and AI Copilot.",
    role: "Product designer",
    isProtected: true,
  },
  {
    slug: "bfcm-prepathon",
    tag: "Campaign",
    title: "BFCM and Prepathon",
    summary:
      "Black Friday campaigns and the Prepathon virtual events for Cloudways, from concept to every touchpoint.",
    role: "Lead designer",
  },
  {
    slug: "ecommerce-website",
    tag: "Web",
    title: "Ecommerce website",
    summary: "An online store designed and built end to end. Details coming soon.",
    role: "Designer and builder",
  },
];

export const services = [
  {
    problem: "My product confuses people.",
    name: "Product design and UX",
    youGet: "Flows and screens your developers can build, tested with real users.",
  },
  {
    problem: "I need a brand people remember.",
    name: "Branding",
    youGet: "A logo, colours, type and the rules to use them.",
  },
  {
    problem: "I need a website live, fast.",
    name: "No-code websites",
    youGet: "A live site you can update yourself.",
  },
  {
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
