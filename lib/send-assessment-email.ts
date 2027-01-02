import { ASSESSMENT_NOTIFY_EMAIL } from "@/lib/brand";
import type { Choice } from "@/lib/assessment";
import { scoredQuestions, qualifyingQuestions } from "@/lib/assessment";

export type EmailStatus =
  | { sent: true }
  | { sent: false; reason: string; missing?: string[] };

export function assessmentEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const from = process.env.RESEND_FROM_EMAIL?.trim() ?? "";
  const to = process.env.ASSESSMENT_NOTIFY_EMAIL?.trim() || ASSESSMENT_NOTIFY_EMAIL;
  const dryRun = process.env.ASSESSMENT_DRY_RUN === "1" || process.env.ASSESSMENT_DRY_RUN === "true";
  const missing: string[] = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!from) missing.push("RESEND_FROM_EMAIL");
  return { apiKey, from, to, dryRun, missing };
}

export async function sendAssessmentLeadEmail(payload: {
  name: string;
  email: string;
  company: string;
  scored: Record<string, Choice>;
  qualifying: Record<string, string>;
  score: number;
  maxScore: number;
  bandLabel: string;
  weakestStep: string;
  gaps: string[];
  q1Scoring: string;
}): Promise<EmailStatus> {
  const cfg = assessmentEmailConfig();
  if (cfg.dryRun) {
    return { sent: false, reason: "ASSESSMENT_DRY_RUN is set; email not sent." };
  }
  if (cfg.missing.length > 0) {
    return {
      sent: false,
      reason: "Email is not configured. Set the listed environment variables on the host.",
      missing: cfg.missing,
    };
  }

  const scoredLines = scoredQuestions.map((q) => {
    const choice = payload.scored[q.id];
    return `${q.id} (${q.invert ? "inverted" : "standard"}): ${choice}\n${q.prompt}`;
  });
  const qualLines = qualifyingQuestions.map((q) => `${q.prompt}\n${payload.qualifying[q.id] ?? ""}`);

  const text = [
    "Macao AI Readiness Check — new lead",
    "",
    `Name: ${payload.name}`,
    `Work email: ${payload.email}`,
    `Company: ${payload.company}`,
    "",
    `Score: ${payload.score} / ${payload.maxScore}`,
    `Band: ${payload.bandLabel}`,
    `Weakest step: ${payload.weakestStep}`,
    `Gaps: ${payload.gaps.join(" | ") || "none flagged"}`,
    payload.q1Scoring,
    "",
    "Scored answers:",
    ...scoredLines,
    "",
    "Qualifying:",
    ...qualLines,
  ].join("\n\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: cfg.from,
      to: [cfg.to],
      reply_to: payload.email,
      subject: `AI Readiness Check: ${payload.company} — ${payload.score}/${payload.maxScore} ${payload.bandLabel}`,
      text,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    return { sent: false, reason: `Resend rejected the send (${res.status}): ${body.slice(0, 240)}` };
  }
  return { sent: true };
}

export async function sendContactEmail(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<EmailStatus> {
  const cfg = assessmentEmailConfig();
  if (cfg.dryRun) {
    return { sent: false, reason: "ASSESSMENT_DRY_RUN is set; email not sent." };
  }
  if (cfg.missing.length > 0) {
    return {
      sent: false,
      reason: "Email is not configured. Set the listed environment variables on the host.",
      missing: cfg.missing,
    };
  }

  const text = [
    "Website contact form — new message",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: cfg.from,
      to: [cfg.to],
      reply_to: payload.email,
      subject: `Website contact: ${payload.name}`,
      text,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    return { sent: false, reason: `Resend rejected the send (${res.status}): ${body.slice(0, 240)}` };
  }
  return { sent: true };
}
