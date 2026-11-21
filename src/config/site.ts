import type { SocialIconName } from "@/data/types";

export type Stat = {
  id: string;
  label: string;
  value: number;
  suffix: string;
};

export const site = {
  name: "eCRM Services",
  wordmark: {
    lead: "eCRM",
    rest: "Services",
  },
  tagline: "Software for the way your business works.",
  description:
    "eCRM Services is a software company. We design, build, and look after custom systems, web and mobile apps, integrations, and business products such as our CRM line.",
  shortDescription:
    "A software company for custom systems, web and mobile apps, integrations, and the business products we already ship.",
  // TODO: confirm the production domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  // TODO: confirm the year to show in the footer if the company record differs.
  copyrightYear: 2026,
  // Static date for sitemap lastmod. Avoids calling new Date() during prerender.
  contentUpdated: "2026-11-19",
  contact: {
    // TODO: confirm phone number.
    phone: "+92 345 5577675",
    phoneHref: "tel:+923455577675",
    // TODO: confirm — replace with the eCRM Services inbox when it is ready.
    email: "info@biztechlogics.com",
    // TODO: confirm the office address. Street line is intentionally unfinished.
    addressLines: ["Office address to be confirmed", "Pakistan"],
    // TODO: confirm — paste a Google Maps embed URL to replace the map placeholder.
    mapEmbedUrl: "",
    // TODO: confirm business hours.
    hours: "Monday to Friday, 9:00–18:00 PKT",
  },
  social: [
    {
      label: "LinkedIn",
      // TODO: confirm profile URL.
      href: "https://www.linkedin.com",
      icon: "linkedin" as SocialIconName,
      includeInSchema: false,
    },
    {
      label: "Facebook",
      // TODO: confirm profile URL.
      href: "https://www.facebook.com",
      icon: "facebook" as SocialIconName,
      includeInSchema: false,
    },
    {
      label: "Instagram",
      // TODO: confirm profile URL.
      href: "https://www.instagram.com",
      icon: "instagram" as SocialIconName,
      includeInSchema: false,
    },
    {
      label: "X",
      // TODO: confirm profile URL.
      href: "https://x.com",
      icon: "x" as SocialIconName,
      includeInSchema: false,
    },
  ],
  // TODO: confirm every figure below before the site is treated as live marketing.
  stats: [
    { id: "years", label: "Years of Experience", value: 10, suffix: "+" },
    { id: "clients", label: "Happy Clients", value: 150, suffix: "+" },
    { id: "users", label: "Active Users", value: 4000, suffix: "+" },
  ] satisfies Stat[],
  hero: {
    eyebrow: "A software company for growing businesses.",
    title: "Software for every part of the business.",
    description:
      "eCRM Services designs and builds the systems your team runs on: custom software, web and mobile apps, integrations, and products such as our CRM line.",
    primaryCta: { label: "Our services", href: "/#services" },
    secondaryCta: { label: "Start a project", href: "/demo" },
    note: "Discovery, build, training, and support can all sit with one team.",
  },
  cta: {
    title: "Have a project in mind? Let's get to work.",
    description:
      "Tell us what you need built or improved. We will scope the software with you, whether that is a new system or one of the products we already ship.",
    primary: { label: "Start a project", href: "/demo" },
    secondary: { label: "Contact us", href: "/contact" },
  },
  labels: {
    learnMore: "Learn more",
    talkToUs: "Talk to us",
    sendMessage: "Send message",
    requestDemo: "Request a demo",
    sending: "Sending…",
    monthly: "Monthly",
    yearly: "Yearly",
    mostPopular: "Most popular",
    readArticle: "Read article",
    backToBlog: "Back to the blog",
    viewAllPosts: "View all posts",
  },
};

export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/$/, "");
  if (path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
