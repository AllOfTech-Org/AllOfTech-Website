import { type NextRequest, NextResponse } from "next/server";
import legacyAssetRedirects from "@/lib/legacy-asset-redirects.json";

const CANONICAL_HOST = "www.alloftech.site";
const CANONICAL_HOSTS = new Set(["alloftech.site", CANONICAL_HOST]);

/** Files that were renamed, so links already shared or indexed keep working. */
const RENAMED_ASSETS = new Map<string, string>(Object.entries(legacyAssetRedirects));

function canonicalPath(pathname: string) {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // A malformed escape cannot match a renamed file.
  }
  const renamed = RENAMED_ASSETS.get(decoded);
  if (renamed) return renamed;

  // Page addresses are lowercase. File names are left alone.
  const lastSegment = pathname.slice(pathname.lastIndexOf("/") + 1);
  if (!lastSegment.includes(".") && !pathname.startsWith("/_next/")) {
    return pathname.replace(/%[0-9A-F]{2}|[A-Z]+/g, (part) =>
      part.startsWith("%") ? part : part.toLowerCase(),
    );
  }
  return pathname;
}

export function middleware(request: NextRequest) {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = (forwardedHost || request.headers.get("host") || request.nextUrl.host)
    .split(":")[0]
    .toLowerCase();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const wrongOrigin =
    CANONICAL_HOSTS.has(host) &&
    (host !== CANONICAL_HOST || forwardedProto === "http" || request.nextUrl.protocol === "http:");
  const pathname = canonicalPath(request.nextUrl.pathname);

  if (!wrongOrigin && pathname === request.nextUrl.pathname) return NextResponse.next();

  const canonical = new URL(request.url);
  canonical.pathname = pathname;
  if (CANONICAL_HOSTS.has(host)) {
    canonical.protocol = "https:";
    canonical.host = CANONICAL_HOST;
    canonical.port = "";
  }
  return NextResponse.redirect(canonical, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
