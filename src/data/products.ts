import type { Faq, IconName } from "@/data/types";

export type ProductFeature = {
  title: string;
  description: string;
};

export type ProductScreenshot = {
  title: string;
  caption: string;
};

export type Product = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  audience: string;
  icon: IconName;
  highlights: string[];
  features: ProductFeature[];
  benefits: ProductFeature[];
  screenshots: ProductScreenshot[];
  faqs: Faq[];
};

export const comingSoon = {
  title: "More coming soon",
  description:
    "Custom software, web and mobile apps, and more products are part of the same practice. If you do not see the system you need, tell us how your team works.",
  cta: "Talk to us",
  href: "/contact",
  icon: "spark" as IconName,
};

export const products: Product[] = [
  {
    slug: "etravel-crm",
    name: "eTravel CRM",
    eyebrow: "For travel agencies and tour operators",
    summary:
      "Run inquiries, quotations, itineraries, bookings, invoices, and follow-ups from one trip file instead of five different tools.",
    description:
      "eTravel CRM is built for agencies and tour operators whose work starts with a question and ends with a departure. It keeps the customer, the quote, the day-by-day plan, the booking, and the money on a single record so the next person on the team can pick up the file without a briefing.",
    audience:
      "Travel agencies, tour operators, and destination teams that sell trips to individuals, groups, or corporate accounts.",
    icon: "plane",
    highlights: [
      "Inquiry and lead inbox",
      "Quotations and itineraries",
      "Bookings and invoicing",
      "Follow-ups that stay attached",
    ],
    features: [
      {
        title: "Inquiry inbox",
        description:
          "Capture trip requests from the website, email, and the front desk in one queue, with the source and the owner visible.",
      },
      {
        title: "Quotations",
        description:
          "Build a priced proposal from your packages and services, then send a version the customer can approve without a new spreadsheet.",
      },
      {
        title: "Itineraries",
        description:
          "Lay out the trip day by day so the client, the reservations desk, and the guide are reading the same plan.",
      },
      {
        title: "Bookings",
        description:
          "Confirm hotels, transport, and activities against the quote, and keep supplier details on the same file.",
      },
      {
        title: "Invoicing",
        description:
          "Issue invoices from the booking and see what is paid, due, or overdue without opening a separate ledger for every trip.",
      },
      {
        title: "Customer follow-ups",
        description:
          "Reminders sit on the inquiry, so a warm lead is not forgotten between the first reply and the deposit.",
      },
    ],
    benefits: [
      {
        title: "One record from first question to departure",
        description:
          "The quote, the itinerary, and the invoice stay with the person who asked. Handovers stop depending on chat history.",
      },
      {
        title: "Fewer missed follow-ups",
        description:
          "The next call is part of the file, not a note someone hoped to remember at the end of the day.",
      },
      {
        title: "Quotes the whole desk can stand behind",
        description:
          "Packages and pricing live in the product, so two agents do not invent two different versions of the same trip.",
      },
      {
        title: "A clearer view of what is converting",
        description:
          "See which inquiries become bookings, and which destinations or agents are carrying the month.",
      },
    ],
    screenshots: [
      {
        title: "Inquiry board",
        caption: "New trip requests, owners, and the next follow-up in one queue.",
      },
      {
        title: "Quotation",
        caption: "A priced proposal built from the same record as the inquiry.",
      },
      {
        title: "Booking file",
        caption: "Itinerary, suppliers, and invoice status on the customer.",
      },
    ],
    faqs: [
      {
        question: "Who is eTravel CRM for?",
        answer:
          "Agencies and tour operators that sell trips and need the inquiry, the quote, the itinerary, and the invoice to stay together. It is not a generic help desk with a travel label.",
      },
      {
        question: "Can we use our own itinerary and quote templates?",
        answer:
          "Yes. Setup includes the fields, stages, and document layouts your desk already uses. We adapt the product to that process instead of asking you to rename your work.",
      },
      {
        question: "Does it replace our accounting software?",
        answer:
          "It tracks what was quoted, invoiced, and collected against a booking. Your accountant can keep the books in the system you already trust. We will confirm any export you need during scoping.",
      },
      {
        question: "How long does a typical setup take?",
        answer:
          "Most desks are taking live inquiries within a few weeks, once templates and users are in place. The exact schedule depends on how many branches and products you sell.",
      },
      {
        question: "Can more than one branch use it?",
        answer:
          "Yes. Teams can share customers and still see the work that belongs to their desk. We will map branches and permissions with you before go-live.",
      },
    ],
  },
  {
    slug: "econnect-crm",
    name: "eConnect CRM",
    eyebrow: "For growing sales teams",
    summary:
      "A general-purpose CRM for leads, customers, a shared pipeline, and the conversations your team should not keep in private chats.",
    description:
      "eConnect CRM is for companies that need one picture of who they are talking to and what happens next. Leads, customer records, pipeline stages, and team notes live together so a deal does not stall because it was stuck in one person's inbox.",
    audience:
      "Sales teams and owner-led businesses that need a straightforward CRM without industry-specific trip or booking workflows.",
    icon: "connect",
    highlights: [
      "Leads and customer records",
      "A shared sales pipeline",
      "Notes, tasks, and handovers",
      "A view of what is stuck",
    ],
    features: [
      {
        title: "Lead capture",
        description:
          "Bring new inquiries into a queue with an owner, a source, and a next step, instead of a shared inbox nobody watches.",
      },
      {
        title: "Customer records",
        description:
          "Keep the company, the contacts, and the history on one page so a colleague can continue the conversation.",
      },
      {
        title: "Sales pipeline",
        description:
          "Move opportunities through the stages you actually use, from first conversation to won or lost, with a reason.",
      },
      {
        title: "Team communication",
        description:
          "Notes and updates sit on the customer, so the context is not trapped in a private chat.",
      },
      {
        title: "Tasks and follow-ups",
        description:
          "Assign the next call or email and see it on the record, not on a separate to-do list that drifts out of date.",
      },
      {
        title: "Pipeline visibility",
        description:
          "See what is moving, what is quiet, and which stage is collecting deals that never close.",
      },
    ],
    benefits: [
      {
        title: "A pipeline people update",
        description:
          "Stages match the way you sell, so the board stays current instead of becoming a monthly cleanup project.",
      },
      {
        title: "Handovers without a meeting",
        description:
          "The last conversation and the next task are on the customer. Someone else can step in.",
      },
      {
        title: "Less double entry",
        description:
          "The lead, the notes, and the outcome are the same record. You are not copying a chat into a sheet at the end of the week.",
      },
      {
        title: "Room to grow",
        description:
          "Start with the pipeline you have. Add fields and stages when the team, not the software, is ready.",
      },
    ],
    screenshots: [
      {
        title: "Pipeline",
        caption: "Open opportunities by stage, owner, and the next follow-up.",
      },
      {
        title: "Customer record",
        caption: "Contacts, notes, and tasks on the same page.",
      },
      {
        title: "Team activity",
        caption: "What changed today, without asking everyone for an update.",
      },
    ],
    faqs: [
      {
        question: "How is eConnect different from eTravel CRM?",
        answer:
          "eTravel CRM is built around trips: quotations, itineraries, bookings, and invoices. eConnect CRM is the general sales product for leads, customers, and a pipeline when you do not sell travel.",
      },
      {
        question: "Can we rename the pipeline stages?",
        answer:
          "Yes. The stages should sound like your process. We set them during implementation and you can adjust them as the team changes how it sells.",
      },
      {
        question: "Is it only for a sales department?",
        answer:
          "It fits any team that tracks conversations through to a decision: founders selling the first accounts, a small sales desk, or a service team that needs a shared customer history.",
      },
      {
        question: "Do you migrate data from spreadsheets?",
        answer:
          "We can import a clean customer or lead list as part of setup. We will look at the sheet with you and agree what is worth bringing across.",
      },
      {
        question: "What does support look like after go-live?",
        answer:
          "You get a named way to reach us for questions, fixes, and the small changes that show up once people are using the product every day. The plan we agree on defines the response expectation.",
      },
    ],
  },
];

export const productInterestOptions = [
  "Custom software",
  "Web application",
  "Mobile app",
  "Business system",
  "Integration",
  ...products.map((product) => product.name),
  "Not sure yet",
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function isProductInterest(value: string): boolean {
  return productInterestOptions.includes(value);
}
