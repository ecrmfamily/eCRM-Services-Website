import type { IconName } from "@/data/types";

export type Reason = {
  icon: IconName;
  title: string;
  summary: string;
  description: string;
};

export const reasonsIntro = {
  eyebrow: "Why choose us",
  title: "A software relationship that continues after launch",
  description:
    "The product matters, and so does the team that builds it. These are the reasons companies stay with eCRM Services once the first month is over.",
};

export const reasons: Reason[] = [
  {
    icon: "easy",
    title: "Easy to use",
    summary: "Screens that match the work, so the team does not need a manual for every click.",
    description:
      "People abandon software when the next action is buried. We keep the daily work obvious: who owns this, what the status is, and what happens next. Training then reinforces a product the team can already read.",
  },
  {
    icon: "customizable",
    title: "Customizable",
    summary: "Fields, stages, and templates shaped around your process, not a generic demo script.",
    description:
      "A travel desk, a field team, and an operations office do not share a workflow. We adjust fields, screens, documents, and permissions so the software uses your words. You should not rename the business to fit a default.",
  },
  {
    icon: "secure",
    title: "Secure and reliable",
    summary: "Customer records treated as something you cannot afford to lose or leak.",
    description:
      "Customer records, orders, and internal data are business records. Access is limited to the people who need it, and the service is run so a busy afternoon does not take the system down with it. We will walk through hosting, access, and backup expectations before you go live.",
  },
  {
    icon: "fast",
    title: "Fast performance",
    summary: "A product that stays quick when the inbox is full and several people are in the same file.",
    description:
      "Slow software gets worked around. Lists, search, and the screen you open every day are kept light so the system is faster than the spreadsheet or inbox it replaces. If a screen is in the way of someone waiting, it is a defect, not a preference.",
  },
  {
    icon: "support",
    title: "Dedicated support",
    summary: "A real person to call when the team is stuck and the work is waiting.",
    description:
      "Support is part of the product, not a mailbox that answers three days later. During rollout you have a named contact. After go-live, the plan we agree defines how you reach us and what kind of response to expect. The phone and email on this site are the same ones we ask you to use.",
  },
  {
    icon: "updates",
    title: "Regular updates",
    summary: "Improvements shipped on a schedule, with room for the changes your team asks for.",
    description:
      "Software that freezes on the day of launch becomes the next legacy system. We release updates and take the small workflow changes that only show up once people are using it for real. You will know what changed, not discover it in the middle of a task.",
  },
];
