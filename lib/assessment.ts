export const SCORE_YES = 2;
export const SCORE_PARTLY = 1;
export const SCORE_NO = 0;
export const MAX_SCORE = 16;

export type Choice = "yes" | "partly" | "no";
export type LadderStep = "Make it work" | "Connect the data" | "Build the AI in";
export type BandId = "just-starting" | "patchy" | "underway";

export const scoredQuestions: {
  id: string;
  prompt: string;
  step: LadderStep;
  /** When true, Yes means a gap (work is still manual). Score is inverted: Yes=0, No=2. */
  invert: boolean;
  gap: string;
}[] = [
  {
    id: "q1",
    prompt:
      "Is there a repeated task each week, such as quotes, follow-ups, bookings, invoices, or candidate and client updates, that still depends on someone doing it by hand?",
    step: "Make it work",
    invert: true,
    gap: "A repeated weekly task is still done by hand.",
  },
  {
    id: "q2",
    prompt:
      "When something in the day-to-day process breaks or stalls, does a named person sort it out within a few days?",
    step: "Make it work",
    invert: false,
    gap: "When work stalls, it is not clear who owns getting it moving again.",
  },
  {
    id: "q3",
    prompt:
      "Does anyone on the team use AI every week for real work, rather than having tried ChatGPT once?",
    step: "Build the AI in",
    invert: false,
    gap: "AI is not yet part of real weekly work.",
  },
  {
    id: "q4",
    prompt: "Is that use shared, or does each person do it their own way?",
    step: "Build the AI in",
    invert: false,
    gap: "AI use is personal rather than a shared way of working.",
  },
  {
    id: "q5",
    prompt:
      "Are customer, job, or client records in one system, rather than spread across WhatsApp, Excel, and email?",
    step: "Connect the data",
    invert: false,
    gap: "Customer and job records still live across WhatsApp, Excel, and email.",
  },
  {
    id: "q6",
    prompt:
      "Could someone else find the history of a customer or client without asking the person who handled it?",
    step: "Connect the data",
    invert: false,
    gap: "Client history still lives with one person instead of in a system.",
  },
  {
    id: "q7",
    prompt:
      "Is there at least one repeated task that AI already drafts or completes, with a person checking it?",
    step: "Build the AI in",
    invert: false,
    gap: "AI is not yet drafting or completing a repeated task with a person checking it.",
  },
  {
    id: "q8",
    prompt: "Do you know which task costs the most staff time each week?",
    step: "Make it work",
    invert: false,
    gap: "It is not yet clear which weekly task costs the most staff time.",
  },
];

export const qualifyingQuestions: { id: string; prompt: string; kind: "text" | "textarea" }[] = [
  {
    id: "headcount",
    prompt: "Roughly how many people work in the business?",
    kind: "text",
  },
  {
    id: "decisionMaker",
    prompt: "Who would decide on bringing in an engineer?",
    kind: "text",
  },
  {
    id: "openToOnsite",
    prompt: "Are you open to someone working in your office one day a week?",
    kind: "text",
  },
  {
    id: "nextThreeMonths",
    prompt: "What do you want changed in the next three months?",
    kind: "textarea",
  },
];

export function choicePoints(choice: Choice, invert: boolean): number {
  const raw = choice === "yes" ? SCORE_YES : choice === "partly" ? SCORE_PARTLY : SCORE_NO;
  return invert ? SCORE_YES - raw : raw;
}

export function bandForScore(score: number): { id: BandId; label: string; blurb: string } {
  if (score <= 5) {
    return {
      id: "just-starting",
      label: "Just starting",
      blurb: "AI is not yet sitting in how the week actually runs. The first job is to make the work itself hold together.",
    };
  }
  if (score <= 10) {
    return {
      id: "patchy",
      label: "Patchy",
      blurb: "Some of this is in place, but it is uneven. A weekly engineer would tighten the weakest step before adding more AI.",
    };
  }
  return {
    id: "underway",
    label: "Underway",
    blurb: "You already use AI in real work. The meeting is about connecting it and putting it into the tools the team already uses.",
  };
}

export type ScoredAnswers = Record<string, Choice>;

export function scoreAssessment(answers: ScoredAnswers) {
  let total = 0;
  const perQuestion: { id: string; points: number; step: LadderStep; gap: string; invert: boolean }[] = [];

  for (const q of scoredQuestions) {
    const choice = answers[q.id];
    if (!choice) {
      throw new Error(`Missing answer for ${q.id}`);
    }
    const points = choicePoints(choice, q.invert);
    total += points;
    perQuestion.push({ id: q.id, points, step: q.step, gap: q.gap, invert: q.invert });
  }

  const steps: LadderStep[] = ["Make it work", "Connect the data", "Build the AI in"];
  const stepAvg = steps.map((step) => {
    const items = perQuestion.filter((p) => p.step === step);
    const avg = items.reduce((s, p) => s + p.points, 0) / items.length;
    return { step, avg };
  });
  stepAvg.sort((a, b) => a.avg - b.avg);
  const weakestStep = stepAvg[0].step;

  const gaps = perQuestion
    .filter((p) => p.points < SCORE_YES)
    .sort((a, b) => {
      const aWeak = a.step === weakestStep ? 0 : 1;
      const bWeak = b.step === weakestStep ? 0 : 1;
      if (aWeak !== bWeak) return aWeak - bWeak;
      return a.points - b.points;
    })
    .slice(0, 3)
    .map((p) => p.gap);

  const band = bandForScore(total);

  return {
    score: total,
    maxScore: MAX_SCORE,
    band: band.id,
    bandLabel: band.label,
    bandBlurb: band.blurb,
    weakestStep,
    gaps,
    perQuestion,
    q1Scoring:
      "Question 1 is inverted. Yes (the repeated task is still done by hand) scores 0; Partly scores 1; No scores 2. Higher total means more ready.",
  };
}

export function isChoice(value: unknown): value is Choice {
  return value === "yes" || value === "partly" || value === "no";
}
