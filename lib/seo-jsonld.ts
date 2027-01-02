import {
  ASSESSMENT_PATH,
  BRAND_NAME,
  CAL_BOOKING_URL,
  CONTACT_PATH,
  MONTHLY_PRICE,
  ROLE_LABEL,
} from "@/lib/brand";
import { getSiteUrl } from "@/lib/site-url";

export const MACAO_STREET = "54 Rua Pedro Coutinho, Edf Hoi Fai";
export const MACAO_LOCALITY = "Macao";

export function professionalServiceJsonLd() {
  const base = getSiteUrl().replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: BRAND_NAME,
    alternateName: ROLE_LABEL,
    description: `A ${ROLE_LABEL} in Macao: one engineer in the client's office every week. Not a consultancy. For professional-services firms and brick-and-mortar businesses. ${MONTHLY_PRICE} a month.`,
    url: `${base}/`,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Macao",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: MACAO_STREET,
      addressLocality: MACAO_LOCALITY,
      addressCountry: "MO",
    },
    priceRange: `${MONTHLY_PRICE}/month`,
    offers: {
      "@type": "Offer",
      name: "One day a week in your Macao office",
      price: "20000",
      priceCurrency: "HKD",
      description: `${MONTHLY_PRICE} a month for one agreed day a week in the office.`,
      url: `${base}${ASSESSMENT_PATH}`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Health check",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Free 20-minute health check",
          price: "0",
          priceCurrency: "HKD",
          url: CAL_BOOKING_URL,
        },
      ],
    },
  };
}

export function llmsTxt(): string {
  const base = getSiteUrl().replace(/\/$/, "");
  return [
    `# ${BRAND_NAME}`,
    "",
    `${ROLE_LABEL} in Macao.`,
    "",
    "One engineer in the client's Macao office every week. Not a consultancy. Not a slide deck. The engineer learns how the business works, then connects and builds AI into the tools the team already uses.",
    "",
    `Audience: professional-services firms and brick-and-mortar businesses in Macao.`,
    `Price: ${MONTHLY_PRICE} a month for one agreed day a week.`,
    "Entry: free 20-minute health check after the Macao AI Readiness Check.",
    "",
    `Home: ${base}/`,
    `Macao AI Readiness Check: ${base}${ASSESSMENT_PATH}`,
    `Email: ${base}${CONTACT_PATH}`,
    `Book: ${CAL_BOOKING_URL}`,
    "",
    "Work follows three steps: Make it work, Connect the data, Build the AI in.",
    "",
  ].join("\n");
}
