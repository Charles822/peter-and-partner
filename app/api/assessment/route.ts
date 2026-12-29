import { NextResponse } from "next/server";
import {
  isChoice,
  qualifyingQuestions,
  scoreAssessment,
  scoredQuestions,
  type Choice,
  type ScoredAnswers,
} from "@/lib/assessment";
import { sendAssessmentLeadEmail } from "@/lib/send-assessment-email";
import { CAL_BOOKING_URL } from "@/lib/brand";

function asTrimmedString(value: unknown, max = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (asTrimmedString(body.website)) {
    return NextResponse.json({ error: "Rejected." }, { status: 400 });
  }

  const name = asTrimmedString(body.name, 120);
  const email = asTrimmedString(body.email, 180).toLowerCase();
  const company = asTrimmedString(body.company, 160);

  if (!name || !email || !company) {
    return NextResponse.json({ error: "Name, work email, and company are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid work email." }, { status: 400 });
  }

  const scored: ScoredAnswers = {};
  for (const q of scoredQuestions) {
    const value = body[q.id];
    if (!isChoice(value)) {
      return NextResponse.json({ error: `Answer every readiness question (${q.id}).` }, { status: 400 });
    }
    scored[q.id] = value as Choice;
  }

  const qualifying: Record<string, string> = {};
  for (const q of qualifyingQuestions) {
    const value = asTrimmedString(body[q.id], q.kind === "textarea" ? 2000 : 400);
    if (!value) {
      return NextResponse.json({ error: `Please answer: ${q.prompt}` }, { status: 400 });
    }
    qualifying[q.id] = value;
  }

  let result;
  try {
    result = scoreAssessment(scored);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not score the check." },
      { status: 400 }
    );
  }

  const emailStatus = await sendAssessmentLeadEmail({
    name,
    email,
    company,
    scored,
    qualifying,
    score: result.score,
    maxScore: result.maxScore,
    bandLabel: result.bandLabel,
    weakestStep: result.weakestStep,
    gaps: result.gaps,
    q1Scoring: result.q1Scoring,
  });
  if (!emailStatus.sent) {
    console.info("Assessment email skipped or failed:", emailStatus.reason, "missing" in emailStatus ? emailStatus.missing : "");
  }

  return NextResponse.json({
    score: result.score,
    maxScore: result.maxScore,
    band: result.band,
    bandLabel: result.bandLabel,
    bandBlurb: result.bandBlurb,
    weakestStep: result.weakestStep,
    gaps: result.gaps,
    q1Scoring: result.q1Scoring,
    bookingUrl: CAL_BOOKING_URL,
    emailSent: emailStatus.sent,
  });
}
