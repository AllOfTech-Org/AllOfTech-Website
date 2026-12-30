"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Brain,
  Clapperboard,
  Globe,
  LayoutTemplate,
  Palette,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import ServiceCards, { type ServiceArticle, type ServiceCardsData } from "@/components/ui/service-cards";
import { SERVICES, type ServiceIconName } from "@/lib/services";

const ICONS: Record<ServiceIconName, LucideIcon> = {
  brain: Brain,
  globe: Globe,
  clapperboard: Clapperboard,
  palette: Palette,
  layout: LayoutTemplate,
  smartphone: Smartphone,
  sparkles: Sparkles,
};

/** Services with a card on the homepage. The others keep their own page and footer link. */
const HOME_SERVICE_SLUGS = new Set(["ai-development", "web-development", "animation", "branding"]);
const HOME_SERVICES = SERVICES.filter((service) => HOME_SERVICE_SLUGS.has(service.slug));

const BLOG_ACCENTS = ["violet", "green", "blue"] as const;

export default function HomeServices() {
  const path = usePathname();
  const atServices = path === "/services";
  const articles: ServiceArticle[] = HOME_SERVICES.map((service, index) => ({
    category: service.eyebrow,
    readTime: service.listingMeta,
    title: service.listingTitle,
    excerpt: service.cardSummary,
    excerptPhone: service.cardSummaryPhone,
    href: service.route,
    accent: BLOG_ACCENTS[index % BLOG_ACCENTS.length],
    imageSrc: service.listingImage,
    imageAlt: service.listingImageAlt,
    comingSoon: !service.listingImage,
    comingSoonLabel: "Coming soon",
    icon: ICONS[service.icon],
    ctaLabel: "View service",
    priority: atServices && index < 2,
    eager: atServices && index < 2,
  }));

  const data: ServiceCardsData = {
    badge: "SERVICES",
    heading: "Built around\nyour business",
    headingId: "services-heading",
    description:
      "Explore our core services: AI, web development, 3D product animation, and branding.",
    aside: "Strategy, design, engineering, and animation from one connected team.",
    viewAllLabel: "All services",
    viewAllHref: "/services",
    showViewAll: false,
    ctaLabel: "View service",
    articles,
  };

  return (
    <div className="aot-home-services fade-up section-major dark">
      <ServiceCards
        id="services"
        data={data}
        className="aot-home-services__blog"
        renderViewAllLink={({ href, children }) => <Link href={href}>{children}</Link>}
        renderArticleLink={({ href, children }) => (
          <Link
            href={href}
            className="focus-visible:ring-ring block h-full min-w-0 rounded-2xl no-underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {children}
          </Link>
        )}
      />
    </div>
  );
}
