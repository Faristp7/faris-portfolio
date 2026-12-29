/* Everything the page says, in one place. The components in components/site only lay it out. */

export const socials = [
  { label: "GitHub", href: "https://github.com/faristp7" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/faris-tp" },
  { label: "Instagram", href: "https://www.instagram.com/faris_tp_" },
  { label: "Twitter", href: "https://x.com/faristp07" },
] as const;

export const chapters = [
  { n: "01", id: "about", name: "About" },
  { n: "02", id: "skills", name: "Skills" },
  { n: "03", id: "projects", name: "Projects" },
  { n: "04", id: "experience", name: "Experience" },
  { n: "05", id: "resume", name: "Resume" },
  { n: "06", id: "contact", name: "Contact" },
] as const;

export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Framer Motion", "TanStack Query"],
  },
  {
    id: "backend",
    title: "Backend",
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Rest API", "Socket.io", "Redis"],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    items: ["Git", "Docker", "AWS", "Vercel", "Figma", "Postman"],
  },
] as const;

export type Project = {
  id: string;
  n: string;
  name: string;
  type: string;
  year: string;
  at: string;
  desc: string;
  tags: string[];
  /* the case study lists a slightly fuller stack than the card */
  caseTags: string[];
  points: string[];
  live: { href: string; label: string };
  also?: { href: string; label: string; year: string };
  img: { src: string; srcSet: string; width: number; height: number; alt: string };
};

export const projects: Project[] = [
  {
    id: "dollar-uae",
    n: "02",
    name: "Dollar UAE",
    type: "Web Application",
    year: "2023",
    at: "Diffrenz Solutions",
    desc: "A seamless car rental app for Dubai, letting users book, manage, and track rentals with ease.",
    tags: ["React", "Redux", "Node.js", "MongoDB"],
    caseTags: ["React", "Redux", "Node.js", "MongoDB"],
    points: [
      "Led frontend development for Dollar and Thrifty car rental platforms serving 10K+ monthly users.",
      "Shipped 5+ production features using TanStack Query, Zustand, and GitHub Actions CI/CD pipelines.",
    ],
    live: { href: "https://dollaruae.com", label: "dollaruae.com" },
    also: { href: "https://www.dollaruae.com/personal-leasing", label: "Dollar PL", year: "2024" },
    img: {
      src: "/assets/work/dollar-uae-1280.webp",
      srcSet:
        "/assets/work/dollar-uae-720.webp 720w, /assets/work/dollar-uae-1280.webp 1280w, /assets/work/dollar-uae-1920.webp 1920w",
      width: 1920,
      height: 1072,
      alt: "Dollar UAE interface: car selection, booking calendar and pricing panels",
    },
  },
  {
    id: "thrifty",
    n: "03",
    name: "Thrifty",
    type: "Web Application",
    year: "2024",
    at: "Diffrenz Solutions",
    desc: "A high-performance car rental booking platform in the UAE, featuring live fleet updates, pricing integrations, and seamless booking flows.",
    tags: ["Node.js", "MongoDB", "Shadcn UI", "TanStack Query"],
    caseTags: ["Next.js", "Node.js", "MongoDB", "Shadcn UI", "TanStack Query"],
    points: [
      "Rebuilt legacy React platform to Next.js, improving SEO and page load speed through server-side rendering.",
      "Developed flexi-lease and subscription booking flows integrated with backend microservices.",
    ],
    live: { href: "https://www.thriftyuae.com", label: "thriftyuae.com" },
    also: { href: "https://pl.thriftyuae.com", label: "Thrifty PL", year: "2024" },
    img: {
      src: "/assets/work/thrifty-1280.webp",
      srcSet:
        "/assets/work/thrifty-720.webp 720w, /assets/work/thrifty-1280.webp 1280w, /assets/work/thrifty-1920.webp 1920w",
      width: 1920,
      height: 1072,
      alt: "Thrifty interface: vehicle cards, date picker, price breakdown and pickup map",
    },
  },
  {
    id: "pvs",
    n: "04",
    name: "PVS",
    type: "Web Application",
    year: "2025",
    at: "Diffrenz Solutions",
    desc: "AI-powered data visualization tool for enterprise clients to process and interpret large datasets with predictive modeling.",
    tags: ["Next.js", "TypeScript", "Antd"],
    caseTags: ["Next.js", "TypeScript", "Antd"],
    points: [],
    live: { href: "https://pvscrm.tycanapps.com", label: "pvscrm.tycanapps.com" },
    img: {
      src: "/assets/work/pvs-1408.webp",
      srcSet: "/assets/work/pvs-720.webp 720w, /assets/work/pvs-1408.webp 1408w",
      width: 1408,
      height: 768,
      alt: "PVS dashboard: performance charts, balances and risk panels",
    },
  },
];

export type ArchiveRow = {
  year: string;
  name: string;
  at: string;
  with: string[];
  href: string;
  label: string;
  repo?: boolean;
};

export const archive: ArchiveRow[] = [
  { year: "2026", name: "pazhayidom", at: "Freelance", with: ["Next.js", "TypeScript", "Framer motion"], href: "https://pazhayidom.com", label: "pazhayidom.com" },
  { year: "2026", name: "builtii", at: "Freelance", with: ["Next.js", "TypeScript", "Framer motion"], href: "https://builtii.ftslab.in", label: "builtii.ftslab.in" },
  { year: "2025", name: "PVS", at: "Diffrenz Solutions", with: ["Next.js", "TypeScript", "Antd"], href: "https://pvscrm.tycanapps.com", label: "pvscrm.tycanapps.com" },
  { year: "2024", name: "Thrifty UAE", at: "Diffrenz Solutions", with: ["Next.js", "Shadcn UI", "TanStack Query"], href: "https://www.thriftyuae.com", label: "thriftyuae.com" },
  { year: "2024", name: "Thrifty PL", at: "Diffrenz Solutions", with: ["React", "TanStack Query", "Zustand"], href: "https://pl.thriftyuae.com", label: "pl.thriftyuae.com" },
  { year: "2024", name: "Dollar PL", at: "Diffrenz Solutions", with: ["React", "TanStack Query", "Zustand"], href: "https://www.dollaruae.com/personal-leasing", label: "dollaruae.com/personal-leasing" },
  { year: "2023", name: "Dollar UAE", at: "Diffrenz Solutions", with: ["React", "Redux", "Node.js", "MongoDB"], href: "https://dollaruae.com", label: "dollaruae.com" },
  { year: "2021", name: "Audio", at: "Freelance", with: ["React", "Redux", "Node.js", "MongoDB"], href: "https://github.com/Faristp7/Audio", label: "github.com/Faristp7/Audio", repo: true },
];

export const roles = [
  {
    period: "2025 — Present",
    company: "Accore Labs",
    title: "Full Stack Developer",
    desc: "Building a high-performance financial analytics platform for enterprise clients in Dubai.",
  },
  {
    period: "2023 — 2025",
    company: "Diffrenz Business Solutions",
    title: "Full Stack Developer",
    desc: "Engineered a scalable car rental booking platform serving users across Dubai.",
  },
  {
    period: "2021 — 2023",
    company: "Freelancer",
    title: "Full Stack Developer",
    desc: "Delivered full-stack solutions end-to-end, modernized legacy systems, and shipped refined UI/UX experiences.",
  },
] as const;

/* Contact settings.
   formEndpoint: POST endpoint of a form backend (Formspree, Web3Forms, your own API route...).
     When set, "Send Message" delivers in the background. While empty, the form opens the
     visitor's email app with the message written and addressed to `email` (kept in two parts
     so the address is not sitting in the markup for scrapers).
   calendarUrl: booking link for "Schedule a Call" (Cal.com, Calendly...). While empty the
     button opens the Say Hello form with a call request already written. */
export const contact = {
  formEndpoint: "",
  email: ["faristpwork", "gmail.com"],
  calendarUrl: "",
  timeZone: "Asia/Dubai",
} as const;
