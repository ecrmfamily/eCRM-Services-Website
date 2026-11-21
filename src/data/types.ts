export const iconNames = [
  "plane",
  "connect",
  "spark",
  "easy",
  "customizable",
  "secure",
  "fast",
  "support",
  "updates",
  "implementation",
  "customization",
  "training",
  "maintenance",
  "custom",
  "web",
  "mobile",
  "systems",
  "integrations",
] as const;

export type IconName = (typeof iconNames)[number];

export type Faq = {
  question: string;
  answer: string;
};

export type SocialIconName = "linkedin" | "facebook" | "instagram" | "x";
