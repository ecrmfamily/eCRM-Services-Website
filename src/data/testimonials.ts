export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

// TODO: confirm — replace every quote, name, and company with an approved client story before launch.
export const testimonials: Testimonial[] = [
  {
    quote:
      "The inquiry used to live in WhatsApp and the quote lived in a sheet. Now the follow-up is on the same file as the trip, and we can see who is waiting on us.",
    name: "Ayesha K.",
    role: "Reservations manager",
    company: "Independent tour operator",
  },
  {
    quote:
      "We needed an internal tool the office and the field could share. The screens match the job, so people stopped keeping a second copy in a sheet.",
    name: "Omar R.",
    role: "Operations lead",
    company: "B2B services firm",
  },
  {
    quote:
      "Training was on our own work, not a sample company. The team started using the new system the same week instead of running the old sheet in parallel for a month.",
    name: "Hina S.",
    role: "Founder",
    company: "Regional services company",
  },
  {
    quote:
      "What I notice is the handover. If someone is out, the next person can open the customer and see the last note and the next call. That used to take a meeting.",
    name: "Daniel M.",
    role: "Team lead",
    company: "Growing sales desk",
  },
];
