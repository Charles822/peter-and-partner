import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono, Montserrat } from "next/font/google";
import { BRAND_NAME, MONTHLY_PRICE, ROLE_LABEL } from "@/lib/brand";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: '--font-serif',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: '--font-mono',
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: '--font-montserrat',
});

const title = `${ROLE_LABEL} in Macao | ${BRAND_NAME}`;
const description = `A ${ROLE_LABEL} in Macao for professional-services firms and brick-and-mortar businesses. One engineer in your office every week — not a consultancy. ${MONTHLY_PRICE} a month. Free 20-minute health check.`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  title: {
    default: title,
    template: `%s | ${BRAND_NAME}`,
  },
  description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "AI engineer Macao",
    "embedded AI engineer",
    "Forward Deployed Engineer Macao",
    "on-call AI engineer",
    "AI automation Macao",
    "CRM integration Macao",
    "professional services AI Macao",
    "brick and mortar AI",
    "Macao SME technology",
  ],
  openGraph: {
    type: "website",
    locale: "en_MO",
    url: "/",
    siteName: BRAND_NAME,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${montserrat.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
