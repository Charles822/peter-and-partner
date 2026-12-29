/** Public origin for canonical URLs, Open Graph, robots.txt, and sitemap. */
export const PUBLIC_SITE_URL = "https://peter-and-partner.vercel.app";

/**
 * Never use VERCEL_URL: that is the per-deployment host (including previews),
 * which leaked into production robots.txt and sitemap.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, "");
  }
  return PUBLIC_SITE_URL;
}
