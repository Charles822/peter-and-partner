export const faqItems: { question: string; answer: string }[] = [
  {
    question: "What is an on-call AI engineer, and is it right for our company?",
    answer:
      "It is one AI-savvy engineer embedded in your business—not a consultancy bench and not a slide deck. They learn how you actually operate, then connect and build AI into the tools you already use. It fits when you have a real stack (website, CRM, ads, internal tools) and want someone in the office every week who ships, not a rotating team of advisors.",
  },
  {
    question: "How is On-Call AI Engineer different from a consultancy or an agency?",
    answer:
      "We are not a consultancy. You get one engineer in your Macao office at least weekly, working in your environment. Priorities are set before the visit, the day is spent building in your tools, and you leave with a short note on what shipped and what comes next—no decks, no junior bench.",
  },
  {
    question: "What does one day a week in our office actually look like?",
    answer:
      "We agree one day a week on site. Priorities are locked before the visit. That day is spent building in your tools—fixing what blocks AI, connecting data, or putting agents and automations into real work. You get a short written note on what shipped and what is next. Async check-ins happen only when they unblock the following visit.",
  },
  {
    question: "Do you only work with businesses in Macao?",
    answer:
      "Macao is the home base and where the weekly on-site day happens. If you are outside Macao but need the same kind of embedded engineer, reach out—we will be honest about whether remote or hybrid can still work for your stack.",
  },
  {
    question: "What happens in the free 20-minute health check?",
    answer:
      "It is a structured conversation about where AI would actually help in your business, and what has to be fixed first so that work is not wasted. We look at slow sites, broken forms, hanging integrations, blind tracking, messy records, and CRM gaps—then whether agents or automations belong in leads, support, or internal tasks. You leave with a short prioritized readout. No cost and no obligation.",
  },
  {
    question: "What does ongoing engagement cost?",
    answer:
      "HK$20,000 a month for one agreed day a week in your office. The health check is free; the retainer starts only if the fit is clear and you want the weekly day.",
  },
  {
    question: "What kinds of problems do you take on?",
    answer:
      "Work follows three steps. Make it work: slow sites, broken forms, hanging integrations, and blind tracking. Connect the data: clean records, tidy the CRM, and join the systems so AI has something reliable to work from. Build the AI in: agents and automations in real work such as leads, support, and internal tasks—and show the team how to run them.",
  },
  {
    question: "Who is Peter Mason, and what does “AI agent” mean?",
    answer:
      "Peter is an AI agent who helps with strategy, briefs, and follow-through so priorities stay aligned between visits. Charles is the engineer in your office and in the codebase. You always have human accountability for what ships; the agent supports planning and communication, not production systems.",
  },
];

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
