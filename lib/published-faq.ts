export type PublishedFaq = {
  question: string;
  /** Plain text. Shown on the homepage and used word for word in the FAQPage schema. */
  answer: string;
  link?: { label: string; href: string };
};

/* Prices, timelines, revisions, ownership, and support must match /terms-and-conditions. */
export const PUBLISHED_FAQS: PublishedFaq[] = [
  {
    question: "What does AllOfTech build?",
    answer:
      "AI customer support, 3D product animation, websites and web apps, mobile apps, branding and UX/UI, and custom business systems. One team handles all of it, so you don't have to manage several vendors. Our clients include schools, retailers, manufacturers, and startups.",
    link: { label: "See all services", href: "/services" },
  },
  {
    question: "How much will my project cost, and when do I pay?",
    answer:
      "It depends on the scope, so we give you a custom quote before any work begins. You pay 40% to start and the remaining 60% on delivery. Consultations and ongoing support can be billed hourly.",
    link: { label: "Compare packages", href: "/packages" },
  },
  {
    question: "How long will it take?",
    answer:
      "An AI chatbot usually takes 4–6 weeks. A complete website redesign usually takes 8–12 weeks. Other projects depend on complexity, and you get a detailed timeline during planning. We deliver 95% of projects on time.",
  },
  {
    question: "What if I want changes?",
    answer:
      "Every project includes two rounds of revisions, requested within 7 days of delivery. Extra rounds or major changes may cost more.",
  },
  {
    question: "Who owns the finished work?",
    answer:
      "You do. Ownership of all deliverables transfers to you once the final payment is made, unless we agree otherwise in writing.",
    link: { label: "Read the full terms", href: "/terms-and-conditions" },
  },
  {
    question: "What happens after launch?",
    answer:
      "You get 30–45 days of free technical support after delivery. It covers bug fixes, minor corrections, and basic usage questions. New features and redesigns are quoted separately, and longer support plans are available.",
  },
  {
    question: "What if the AI chatbot doesn't know the answer?",
    answer:
      "It hands the chat to a person on your team, with the full conversation attached. The chatbot is built to answer only from information you approve, and you can review its conversations.",
    link: { label: "See AI customer support", href: "/services/ai-development" },
  },
  {
    question: "Can we work together if I'm outside Bangladesh?",
    answer:
      "Yes. We're based in Dhaka and work with businesses worldwide. We communicate by email, WhatsApp, and Google Meet, and acknowledge messages within 24–48 business hours.",
  },
];
