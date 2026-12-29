"use client";

import { useState } from "react";
import { Bolt } from "lucide-react";
import { CAL_BOOKING_URL, ROLE_LABEL } from "@/lib/brand";
import {
  qualifyingQuestions,
  scoredQuestions,
  type Choice,
} from "@/lib/assessment";

type Result = {
  score: number;
  maxScore: number;
  bandLabel: string;
  bandBlurb: string;
  weakestStep: string;
  gaps: string[];
  q1Scoring: string;
  bookingUrl: string;
};

const CHOICES: { value: Choice; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "partly", label: "Partly" },
  { value: "no", label: "No" },
];

export function AssessmentForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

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
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as Result & { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Could not submit the check.");
        return;
      }
      setResult(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Network error. Try again in a moment.");
    } finally {
      setPending(false);
    }
  }

  const intro = (
        <>
        <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
          {ROLE_LABEL} · Macao
        </p>
        <h1 className="text-4xl md:text-5xl font-medium font-serif text-gray-900 tracking-tight mb-4">
          Macao AI Readiness Check
        </h1>
        <p className="text-lg text-gray-500 font-montserrat leading-relaxed mb-3">
          See how the business actually uses AI today, and where the week is still manual.
        </p>
        <p className="text-sm text-gray-500 font-montserrat leading-relaxed mb-12 max-w-2xl">
          For professional-services firms and brick-and-mortar businesses. Eight short questions, then a score
          and whether a 20-minute meeting can add value. Not a consultancy pitch.
        </p>
        </>
  );

  if (result) {
    return (
      <div className="rounded-[2.5rem] bg-white border border-gray-100 p-8 md:p-12">
        <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Your result</p>
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 tracking-tight mb-3">
          {result.score} / {result.maxScore} — {result.bandLabel}
        </h2>
        <p className="text-gray-500 font-montserrat leading-relaxed mb-8 max-w-2xl">{result.bandBlurb}</p>
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="rounded-2xl bg-gray-50 border border-gray-100 p-6">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Weakest step</p>
            <p className="font-montserrat font-semibold text-gray-900">{result.weakestStep}</p>
          </div>
          <div className="rounded-2xl bg-gray-50 border border-gray-100 p-6">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Where the week is still manual</p>
            <ul className="text-sm text-gray-600 font-montserrat space-y-2 list-disc pl-4">
              {(result.gaps.length ? result.gaps : ["The basics look in place — a meeting can still map what to build next."]).map(
                (gap) => (
                  <li key={gap}>{gap}</li>
                )
              )}
            </ul>
          </div>
        </div>
        <p className="text-xs text-gray-400 font-montserrat mb-8">{result.q1Scoring}</p>
        <p className="text-sm text-gray-500 font-montserrat mb-4">
          The 20-minute call is available now.
        </p>
        <a
          href={result.bookingUrl || CAL_BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors font-montserrat"
        >
          Book a 20-minute health check
          <Bolt className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <>
    {intro}
    <form onSubmit={onSubmit} className="space-y-10">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <section className="rounded-[2.5rem] bg-white border border-gray-100 p-8 md:p-12">
        <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">About you</p>
        <h2 className="text-2xl font-serif text-gray-900 mb-6">So we can send you a useful readout</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <label className="block text-left">
            <span className="text-sm font-montserrat font-medium text-gray-700">Name</span>
            <input
              required
              name="name"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-montserrat focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </label>
          <label className="block text-left">
            <span className="text-sm font-montserrat font-medium text-gray-700">Work email</span>
            <input
              required
              type="email"
              name="email"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-montserrat focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </label>
          <label className="block text-left">
            <span className="text-sm font-montserrat font-medium text-gray-700">Company</span>
            <input
              required
              name="company"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-montserrat focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </label>
        </div>
      </section>

      <section className="rounded-[2.5rem] bg-white border border-gray-100 p-8 md:p-12 space-y-8">
        <div>
          <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Eight questions</p>
          <h2 className="text-2xl font-serif text-gray-900 mb-2">How the business uses AI today</h2>
          <p className="text-sm text-gray-500 font-montserrat">Yes, Partly, or No. Higher score means more ready.</p>
        </div>
        {scoredQuestions.map((q, i) => (
          <fieldset key={q.id} className="text-left border-t border-gray-100 pt-6 first:border-t-0 first:pt-0">
            <legend className="font-montserrat font-medium text-gray-900 text-sm md:text-base leading-snug">
              {i + 1}. {q.prompt}
            </legend>
            {q.invert ? (
              <p className="mt-2 text-xs text-gray-400 font-montserrat">
                Yes here means the work is still manual — that scores lower. No means it is no longer done by hand.
              </p>
            ) : q.id === "q4" ? (
              <p className="mt-2 text-xs text-gray-400 font-montserrat">
                Yes = the team shares a way of working. No = each person does it their own way.
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-2">
              {CHOICES.map((c) => (
                <label
                  key={c.value}
                  className="cursor-pointer rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-montserrat has-[:checked]:bg-black has-[:checked]:text-white has-[:checked]:border-black"
                >
                  <input required className="sr-only" type="radio" name={q.id} value={c.value} />
                  {c.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </section>

      <section className="rounded-[2.5rem] bg-white border border-gray-100 p-8 md:p-12 space-y-6">
        <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">A few more details</p>
        <h2 className="text-2xl font-serif text-gray-900">So we know if a meeting can add value</h2>
        {qualifyingQuestions.map((q) => (
          <label key={q.id} className="block text-left">
            <span className="text-sm font-montserrat font-medium text-gray-700">{q.prompt}</span>
            {q.kind === "textarea" ? (
              <textarea
                required
                name={q.id}
                rows={4}
                className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-montserrat focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
              />
            ) : (
              <input
                required
                name={q.id}
                className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-montserrat focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
              />
            )}
          </label>
        ))}
      </section>

      {error ? <p className="text-sm text-red-600 font-montserrat">{error}</p> : null}

      <button
        type="submit"
        disabled={pending}
        className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 disabled:opacity-60 transition-colors font-montserrat"
      >
        {pending ? "Scoring…" : "See my readiness"}
      </button>
    </form>
    </>
  );
}
