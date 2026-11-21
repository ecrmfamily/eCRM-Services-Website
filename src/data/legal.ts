export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalDocument = {
  title: string;
  path: string;
  description: string;
  // TODO: confirm with counsel before this page is treated as a published policy.
  updated: string;
  notice: string;
  sections: LegalSection[];
};

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  path: "/privacy-policy",
  description:
    "How eCRM Services handles personal information submitted through this website.",
  updated: "2026-11-19",
  notice:
    "This is a starter policy so the page exists. Have it reviewed by counsel and update the details before the site is treated as live.",
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        "This website is operated by eCRM Services. When this policy says “we”, it means eCRM Services. For privacy questions, use the email and phone published on the contact page.",
      ],
    },
    {
      heading: "Information you give us",
      paragraphs: [
        "If you use the contact form or the demo form, we collect the details you submit: name, email address, phone number, company, the product you are interested in, and your message. A demo request may also include a preferred date.",
        "Please do not send passwords, payment card numbers, or other people's sensitive information through these forms.",
      ],
    },
    {
      heading: "Information collected automatically",
      paragraphs: [
        "If analytics is enabled, the site may record standard usage data such as pages viewed, roughly where a visit came from, and device or browser type. Analytics is loaded only when a measurement ID is configured. You can control cookies through your browser.",
        "Hosting and security logs may also store IP addresses and request details for a limited time so we can keep the site available and investigate abuse.",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: [
        "We use form submissions to reply to you, schedule a conversation, and understand which product you asked about. We do not sell this information.",
        "We use analytics, when it is switched on, to see which pages are useful. We use technical logs to operate and protect the site.",
      ],
    },
    {
      heading: "Who we share it with",
      paragraphs: [
        "Email delivery may pass your message through an email provider such as Resend or an SMTP host that we configure. The site may be hosted on a platform such as Vercel. Those providers process data only so we can run the site and reply to you.",
        "We may also disclose information if the law requires it, or to protect the site and the people who use it.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep inquiry details for as long as we need them to respond and to keep a record of the conversation. If you ask us to delete a marketing inquiry and we have no other reason to retain it, we will remove it from our working mailbox and tools.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        "You can ask what information we hold from your form submission, ask us to correct it, or ask us to delete it, by emailing the address on the contact page. You can also stop analytics cookies in your browser.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "Privacy requests go to the email address listed on the contact page. Please include enough detail for us to find the right message.",
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  title: "Terms of use",
  path: "/terms",
  description: "The terms that apply when you use the eCRM Services website.",
  updated: "2026-11-19",
  notice:
    "These are starter terms so the page exists. Have them reviewed by counsel before the site is treated as live. They are not a software subscription agreement.",
  sections: [
    {
      heading: "Using this website",
      paragraphs: [
        "This website describes eCRM Services and the software it designs, builds, and supports. You may browse it for that information. You may not misuse it, attempt to break it, or send unlawful content through the forms.",
      ],
    },
    {
      heading: "Product information and pricing",
      paragraphs: [
        "Descriptions are an overview, not a specification or a promise that a particular feature is in your deployment. Prices shown on the pricing page are discussion figures until we confirm a quote with you in writing. Nothing on this site is an offer you can accept by clicking a button.",
      ],
    },
    {
      heading: "Demos and messages",
      paragraphs: [
        "Submitting a demo or contact form asks us to reply. It does not create an account, reserve a time, or start a paid subscription. A contract for software or services exists only when both sides agree to it separately.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "The eCRM Services name, the product names, the text, and the design of this site belong to eCRM Services or its licensors. You may not copy the site or the product names for your own product. You may share links to public pages.",
      ],
    },
    {
      heading: "Liability",
      paragraphs: [
        "The site is provided for general information. We work to keep it accurate and available, and we do not warrant that it will always be error-free or uninterrupted. To the extent the law allows, we are not liable for losses that come from relying on the site instead of a confirmed quote or contract.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "We may update these terms or the site as the products and the company details change. The date at the top of this page will change when we do. Continued use of the site after an update means you are looking at the current terms.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "Questions about these terms can be sent through the contact page.",
      ],
    },
  ],
};
