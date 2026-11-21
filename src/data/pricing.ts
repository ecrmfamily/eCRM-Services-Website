import type { Faq } from "@/data/types";

export type BillingPeriod = "monthly" | "yearly";

export type PricingPlan = {
  id: string;
  name: string;
  description: string;
  // TODO: confirm currency and every amount. Null means the card shows "Custom".
  monthly: number | null;
  yearlyMonthly: number | null;
  features: string[];
  cta: string;
  href: string;
  highlighted: boolean;
};

export const pricingPage = {
  eyebrow: "Pricing",
  title: "A clear starting point, scoped to your team",
  description:
    "Hosted products have a starting shape below. Custom software, apps, and larger rollouts are scoped with you. Talk to us before you treat any number as a quote.",
  // TODO: confirm currency. Amounts below are placeholders.
  currency: "USD",
  currencySymbol: "$",
  periodNote: "Yearly prices are shown per month, billed annually.",
  customNote:
    "Contact us for custom pricing. Hosted products, custom software, and support are scoped with you before anything is invoiced.",
  toggleLabel: "Billing period",
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "A small team moving one workflow off spreadsheets and into a hosted product.",
    monthly: 49,
    yearlyMonthly: 39,
    features: [
      "Up to 3 users",
      "One hosted product",
      "Core pipeline and customer records",
      "Email support",
      "Guided setup call",
    ],
    cta: "Start a project",
    href: "/demo",
    highlighted: false,
  },
  {
    id: "professional",
    name: "Professional",
    description: "A team that needs more than one product, onboarding, and a faster reply.",
    monthly: 99,
    yearlyMonthly: 79,
    features: [
      "Up to 15 users",
      "eTravel CRM and eConnect CRM, or a custom scope",
      "Custom fields and stages",
      "Onboarding session for the team",
      "Priority support",
    ],
    cta: "Start a project",
    href: "/demo",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Custom software, several teams, and a named success contact.",
    monthly: null,
    yearlyMonthly: null,
    features: [
      "User count agreed with you",
      "Branch and role setup",
      "Data import from your current lists",
      "Training program",
      "Dedicated success contact",
    ],
    cta: "Contact us",
    href: "/contact",
    highlighted: false,
  },
];

export const pricingFaqs: Faq[] = [
  {
    question: "Are these prices final?",
    answer:
      "No. The cards are a starting shape for hosted products. Custom software is quoted from the work. We confirm scope and cost with you before you are asked to commit.",
  },
  {
    question: "Can we buy online?",
    answer:
      "Not from this site. Start a project or contact us and we will scope the work. There is no checkout.",
  },
  {
    question: "What is included in setup?",
    answer:
      "Users, the stages and fields you need on day one, a practical training session, and a path for questions after go-live. Data imports and extra branches are quoted with the work.",
  },
  {
    question: "Can we change plans later?",
    answer:
      "Yes. Teams usually start with the system they need now and add users, another product, or further custom work once the first one is in daily use.",
  },
];
