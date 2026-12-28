export const CASE_STUDIES_TITLE = "Case Studies | AllOfTech Success Stories & Portfolio";
export const CASE_STUDIES_DESCRIPTION =
  "Explore verified AllOfTech work in AI customer support, web development, and product animation, including client-approved outcomes and live project proof.";
export const CASE_STUDIES_OG_DESCRIPTION =
  "AllOfTech case studies in AI customer support, web development, and product animation.";
export const CASE_STUDIES_KEYWORDS = [
  "AllOfTech case studies",
  "project portfolio",
  "success stories",
  "technology solutions",
  "AI projects",
  "web development projects",
  "animation case study",
  "3D animation reel",
  "mobile app projects",
];

export type CaseStudy = {
  slug:
    | "pb973-website-redesign"
    | "3d-product-animation-reel"
    | "mashover-ai-customer-support"
    | "campaign-graphic-design";
  route: string;
  /** Short name for cards, breadcrumbs and menus. */
  name: string;
  category: string;
  /** Browser title, kept under 60 characters. */
  title: string;
  description: string;
  keywords: string[];
  heading: string;
  summary: string;
  details: { label: string; text: string }[];
  review?: { quote: string; author: string };
  service: { label: string; href: string };
  image: string;
  imageAlt: string;
  cardImage: string;
  accent: "lime" | "teal" | "pink" | "violet";
  /** Fragment this project used before it had its own page. */
  legacyHash: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "pb973-website-redesign",
    route: "/case-studies/pb973-website-redesign",
    name: "PB(973)",
    category: "Website",
    title: "PB(973) Website Redesign Case Study | AllOfTech",
    description:
      "How AllOfTech redesigned the website for PB(973), a pickleball club in Flanders, NJ. Compare the site before and after, on desktop and on a phone.",
    keywords: ["website redesign case study", "pickleball club website", "PB973 website"],
    heading: "PB(973) website redesign",
    summary: "A redesigned website for a pickleball club in Flanders, New Jersey.",
    details: [
      { label: "Client", text: "PB(973), a pickleball club in Flanders, New Jersey." },
      { label: "Work", text: "Website redesign, on desktop and mobile." },
      { label: "See it", text: "Compare the old and new pages above, then scroll the phone view." },
    ],
    service: { label: "Web development services", href: "/services/web-development" },
    image: "/images/case-studies/pb973-website-after-redesign.webp",
    imageAlt: "PB(973) website after the redesign by AllOfTech",
    cardImage: "/images/case-studies/pb973-website-after-redesign.webp",
    accent: "lime",
    legacyHash: "case-study-1",
  },
  {
    slug: "3d-product-animation-reel",
    route: "/case-studies/3d-product-animation-reel",
    name: "3D reel",
    category: "Animation",
    title: "3D Product Animation Reel Case Study | AllOfTech",
    description:
      "Watch the AllOfTech 3D product animation reel: controller, lipstick, house, chair, coffee and car scenes, all made in 3D with nothing filmed.",
    keywords: ["3D product animation reel", "3D product visualization examples", "CGI reel"],
    heading: "3D product animation reel",
    summary: "Six scenes of products and places, all made in 3D. None of it was filmed.",
    details: [
      { label: "Project", text: "AllOfTech studio reel." },
      { label: "Work", text: "3D product visualization and environment motion." },
      { label: "Scenes", text: "Game controller, lipstick, house, chair, coffee and car." },
    ],
    service: { label: "3D product animation services", href: "/services/animation" },
    image: "/images/case-studies/3d-render-red-car-on-wet-street.webp",
    imageAlt: "A red car rendered in 3D on a wet street",
    cardImage: "/images/case-studies/3d-scene-red-car.webp",
    accent: "teal",
    legacyHash: "case-study-2",
  },
  {
    slug: "mashover-ai-customer-support",
    route: "/case-studies/mashover-ai-customer-support",
    name: "Mashover",
    category: "AI support",
    title: "Mashover AI Customer Support Case Study | AllOfTech",
    description:
      "An AI assistant for the clothing brand Mashover that answers customers and hands tricky cases to a person. See a sample chat and client-reported results.",
    keywords: ["AI customer support case study", "AI chatbot for clothing brand", "Mashover"],
    heading: "Mashover AI customer support",
    summary: "An AI assistant that answers a clothing brand’s customers, day and night.",
    details: [
      { label: "Client", text: "Mashover, a clothing brand." },
      { label: "Work", text: "AI customer support chatbot with handoff to a person." },
      { label: "Results", text: "The client reported 23% more sales and a 66% better response rate. Results vary." },
    ],
    review: {
      quote:
        "The AI chatbot has been a game-changer for my business. Customers get instant answers about my products, they feel heard, and their satisfaction has noticeably increased.",
      author: "Saidur Rahman, Mashover",
    },
    service: { label: "AI customer support services", href: "/services/ai-development" },
    image: "/images/case-studies/mashover-ai-chatbot.webp",
    imageAlt: "Mashover AI customer service chatbot",
    cardImage: "/images/case-studies/mashover-ai-chatbot.webp",
    accent: "pink",
    legacyHash: "case-study-4",
  },
  {
    slug: "campaign-graphic-design",
    route: "/case-studies/campaign-graphic-design",
    name: "Posters",
    category: "Branding",
    title: "Campaign Graphic Design Case Study | AllOfTech",
    description:
      "Ten campaign posters AllOfTech designed for its own marketing, covering websites, AI and branding. Open any poster to see the design at full size.",
    keywords: ["graphic design case study", "campaign poster design", "social media graphics"],
    heading: "Campaign graphic design",
    summary: "Posters we designed for AllOfTech’s own campaigns.",
    details: [
      { label: "Project", text: "AllOfTech campaigns." },
      { label: "Work", text: "Graphic design for ten campaign posters." },
      { label: "Topics", text: "Websites, AI support and branding." },
    ],
    service: { label: "Branding services", href: "/services/branding" },
    image: "/images/case-studies/poster-make-your-brand-stand-out.webp",
    imageAlt: "Campaign poster: make your brand stand out in the crowd",
    cardImage: "/images/case-studies/poster-make-your-brand-stand-out.webp",
    accent: "violet",
    legacyHash: "case-study-5",
  },
];

export function getCaseStudy(slug: CaseStudy["slug"]): CaseStudy {
  const study = CASE_STUDIES.find((entry) => entry.slug === slug);
  if (!study) throw new Error(`Unknown case study: ${slug}`);
  return study;
}
