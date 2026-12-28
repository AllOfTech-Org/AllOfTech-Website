import { SEO_VIDEOS, videoContentUrl, videoThumbnailUrl } from "@/lib/seo-media";
import { SITE_URL } from "@/lib/site";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${[...new Set(SEO_VIDEOS.map((video) => video.pagePath))]
  .map((pagePath) => {
    const videos = SEO_VIDEOS.filter((video) => video.pagePath === pagePath)
      .map(
        (video) => `    <video:video>
      <video:thumbnail_loc>${escapeXml(videoThumbnailUrl(video))}</video:thumbnail_loc>
      <video:title>${escapeXml(video.name)}</video:title>
      <video:description>${escapeXml(video.description)}</video:description>
      <video:content_loc>${escapeXml(videoContentUrl(video))}</video:content_loc>
      <video:publication_date>${video.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:live>no</video:live>
    </video:video>`,
      )
      .join("\n");
    return `  <url>
    <loc>${escapeXml(`${SITE_URL}${pagePath}`)}</loc>
${videos}
  </url>`;
  })
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
