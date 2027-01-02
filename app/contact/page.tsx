import type { Metadata } from "next";
import Link from "next/link";
import { Code2 } from "lucide-react";
import { BRAND_NAME } from "@/lib/brand";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Email us",
  description:
    "Send a short message to On-Call AI Engineer in Macao. Name, email, and a note — we will reply to the address you give.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-[#FAFAFA]/90 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-gray-800 hover:text-black transition-colors font-montserrat font-semibold"
          >
            <span className="bg-black text-white p-1 rounded-md">
              <Code2 className="w-4 h-4" />
            </span>
            {BRAND_NAME}
          </Link>
          <Link href="/" className="text-sm text-gray-500 hover:text-black font-montserrat">
            Home
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 md:py-16 pb-24">
        <ContactForm />
      </main>
    </div>
  );
}
