import { CASE_STUDIES } from "@/lib/case-studies";
import { SERVICES } from "@/lib/services";
import { absoluteAsset, SITE_URL } from "@/lib/site";

export type SeoVideo = {
  pagePath: string;
  contentPath: string;
  name: string;
  description: string;
  thumbnailPath: string;
  /** Date the file was first published on the site. */
  uploadDate: string;
};

export const SEO_VIDEOS: SeoVideo[] = [
  {
    pagePath: "/services/animation",
    contentPath: "/images/services/custom-3d-animation-scene.mp4",
    name: "AllOfTech custom 3D animation",
    description:
      "Product and environment in 3D — scenes you can show, explain, and sell, kept in a professional register.",
    thumbnailPath: "/images/services/3d-product-animation-game-controllers.webp",
    uploadDate: "2026-08-23",
  },
  {
    pagePath: "/services/animation",
    contentPath: "/images/services/3d-animation-studio-reel.mp4",
    name: "AllOfTech animation reel",
    description:
      "Studio reel of AllOfTech 3D product visualization and environment motion — a silent loop that shows how the work sells.",
    thumbnailPath: "/images/services/3d-product-animation-banner.webp",
    uploadDate: "2026-08-23",
  },
  {
    pagePath: "/case-studies/3d-product-animation-reel",
    contentPath: "/images/case-studies/3d-product-animation-reel.mp4",
    name: "AllOfTech 3D product animation reel",
    description:
      "3D reel with controller, lipstick, house, chair, coffee and car scenes. Every shot was made in 3D.",
    thumbnailPath: "/images/case-studies/3d-product-animation-reel-poster.webp",
    uploadDate: "2026-12-28",
  },
];

const CASE_STUDY_IMAGES: Record<string, string[]> = {
  "/case-studies/pb973-website-redesign": [
    "/images/case-studies/pb973-website-before-redesign.webp",
    "/images/case-studies/pb973-website-after-redesign.webp",
    "/images/case-studies/pb973-website-mobile-view.webp",
  ],
  "/case-studies/3d-product-animation-reel": [
    "/images/case-studies/3d-product-animation-reel-poster.webp",
    "/images/case-studies/3d-scene-game-controller.webp",
    "/images/case-studies/3d-scene-lipstick.webp",
    "/images/case-studies/3d-scene-forest-house.webp",
    "/images/case-studies/3d-scene-office-chair.webp",
    "/images/case-studies/3d-scene-coffee-cup.webp",
    "/images/case-studies/3d-scene-red-car.webp",
  ],
  "/case-studies/mashover-ai-customer-support": ["/images/case-studies/mashover-ai-chatbot.webp"],
  "/case-studies/campaign-graphic-design": [
    "/images/case-studies/poster-more-than-just-a-website.webp",
    "/images/case-studies/poster-make-your-brand-stand-out.webp",
    "/images/case-studies/poster-ai-delivers-value-with-purpose.webp",
    "/images/case-studies/poster-who-responds-at-10-pm.webp",
    "/images/case-studies/poster-make-your-first-website.webp",
    "/images/case-studies/poster-rule-your-market-with-intelligent-systems.webp",
    "/images/case-studies/poster-turn-clicks-into-clients.webp",
    "/images/case-studies/poster-welcome-to-the-digital-era.webp",
    "/images/case-studies/poster-five-seconds-is-all-it-takes.webp",
    "/images/case-studies/poster-ready-to-level-up.webp",
  ],
};

function unique(paths: Array<string | undefined>) {
  return [...new Set(paths.filter((path): path is string => Boolean(path)))];
}

export function serviceImagePaths() {
  return unique(
    SERVICES.flatMap((service) => [
      service.listingImage,
      service.heroImage,
      ...service.gallery.map((slot) => slot.imageSrc),
      ...service.showcases.map((item) => item.imageSrc),
    ]),
  );
}

export function sitemapImagesForPath(path: string) {
  if (path === "/" || path === "/services") {
    return unique([
      "/images/brand/alloftech-logo.png",
      ...SERVICES.map((service) => service.listingImage),
    ]);
  }

  if (path.startsWith("/services/")) {
    const service = SERVICES.find((entry) => entry.route === path);
    if (!service) return ["/images/brand/alloftech-logo.png"];
    return unique([
      service.heroImage,
      service.listingImage,
      ...service.gallery.map((slot) => slot.imageSrc),
      ...service.showcases.map((item) => item.imageSrc),
    ]);
  }

  if (path === "/case-studies") {
    return unique(["/images/brand/alloftech-logo.png", ...CASE_STUDIES.flatMap((study) => CASE_STUDY_IMAGES[study.route])]);
  }

  if (CASE_STUDY_IMAGES[path]) return CASE_STUDY_IMAGES[path];

  return ["/images/brand/alloftech-logo.png"];
}

export function sitemapImageUrls(path: string) {
  return sitemapImagesForPath(path).map((image) => absoluteAsset(image));
}

export function videoContentUrl(video: SeoVideo) {
  return `${SITE_URL}${video.contentPath}`;
}

export function videoThumbnailUrl(video: SeoVideo) {
  return absoluteAsset(video.thumbnailPath);
}
