import type { IconName } from "@/data/types";

export type Service = {
  step: string;
  icon: IconName;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    step: "01",
    icon: "custom",
    title: "Custom software",
    description:
      "Systems shaped around a process you already have, instead of asking the team to bend around a tool that was built for someone else.",
  },
  {
    step: "02",
    icon: "web",
    title: "Web applications",
    description:
      "Customer portals, internal tools, and public sites that share the same records your team works from every day.",
  },
  {
    step: "03",
    icon: "mobile",
    title: "Mobile apps",
    description:
      "Phone and tablet apps for people who do the work away from a desk, connected to the same system as the office.",
  },
  {
    step: "04",
    icon: "systems",
    title: "Business systems",
    description:
      "CRM, operations, and the records that should not live in inboxes and spreadsheets. eTravel CRM and eConnect CRM are part of this line.",
  },
  {
    step: "05",
    icon: "integrations",
    title: "Integrations",
    description:
      "Connect the tools you already use so a change in one place shows up in the others, without a second round of data entry.",
  },
  {
    step: "06",
    icon: "maintenance",
    title: "Care and support",
    description:
      "Training, fixes, and the updates that keep the software current after launch. You are not handed a login and left alone.",
  },
];
