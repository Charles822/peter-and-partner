import { BRAND_NAME } from "@/lib/brand";
import { createBrandSocialImageResponse, BRAND_OG_SIZE } from "@/lib/og-brand-image";

export const runtime = "nodejs";
export const alt = BRAND_NAME;
export const size = BRAND_OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createBrandSocialImageResponse();
}
