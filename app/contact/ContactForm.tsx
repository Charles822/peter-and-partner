"use client";

import { useState } from "react";
import Link from "next/link";
import { ASSESSMENT_PATH, ROLE_LABEL } from "@/lib/brand";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = new FormData(e.currentTarget);
    const payload: Record<string, string> = {};
    form.forEach((value, key) => {
      if (typeof value === "string") payload[key] = value;
    });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string; sent?: boolean };
      if (!res.ok) {
        setError(data.error ?? "Could not send your message.");
        return;
      }
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Network error. Try again in a moment.");
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-[2.5rem] bg-white border border-gray-100 p-8 md:p-12">
        <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
          {ROLE_LABEL} · Macao
        </p>
        <h1 className="text-4xl md:text-5xl font-medium font-serif text-gray-900 tracking-tight mb-4">
          Message sent
        </h1>
        <p className="text-lg text-gray-500 font-montserrat leading-relaxed mb-8 max-w-2xl">
          Thanks — we have your note and will reply to the email you gave us.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors font-montserrat"
          >
            Back home
          </Link>
          <Link
            href={ASSESSMENT_PATH}
            className="inline-flex items-center bg-white border border-gray-200 text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-50 transition-colors font-montserrat"
          >
            Take the readiness check
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
        {ROLE_LABEL} · Macao
      </p>
      <h1 className="text-4xl md:text-5xl font-medium font-serif text-gray-900 tracking-tight mb-4">
        Email us
      </h1>
      <p className="text-lg text-gray-500 font-montserrat leading-relaxed mb-12 max-w-2xl">
        A short note is enough. Say who you are and what you want to talk about.
      </p>

      <form onSubmit={onSubmit} className="space-y-8">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

        <section className="rounded-[2.5rem] bg-white border border-gray-100 p-8 md:p-12 space-y-6">
          <label className="block text-left">
            <span className="text-sm font-montserrat font-medium text-gray-700">Name</span>
            <input
              required
              name="name"
              maxLength={120}
              autoComplete="name"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-montserrat focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </label>
          <label className="block text-left">
            <span className="text-sm font-montserrat font-medium text-gray-700">Email address</span>
            <input
              required
              type="email"
              name="email"
              maxLength={180}
              autoComplete="email"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-montserrat focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </label>
          <label className="block text-left">
            <span className="text-sm font-montserrat font-medium text-gray-700">Message</span>
            <textarea
              required
              name="message"
              rows={6}
              minLength={10}
              maxLength={4000}
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-montserrat focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </label>
        </section>

        {error ? <p className="text-sm text-red-600 font-montserrat">{error}</p> : null}

        <button
          type="submit"
          disabled={pending}
          className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 disabled:opacity-60 transition-colors font-montserrat"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
      </form>
    </>
  );
}
