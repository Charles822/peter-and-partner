import Image from "next/image";

/**
 * Logo files (nominative use: tools a business may already use, not partners):
 * - Grok: official product icon from grok.com/icon-512x512.png
 * - Gemini: Google Gemini mark (Simple Icons googlegemini.svg, official four-point spark)
 * - DeepSeek: official whale mark from the DeepSeek GitHub organization avatar
 */

const tools = [
  { name: "Grok", src: "/tools/grok.png", width: 40, height: 40, unoptimized: false },
  { name: "Gemini", src: "/tools/gemini.svg", width: 40, height: 40, unoptimized: true },
  { name: "DeepSeek", src: "/tools/deepseek.png", width: 40, height: 40, unoptimized: false },
] as const;

function Arrow() {
  return (
    <svg
      className="h-7 w-7 shrink-0 text-gray-300 rotate-90 md:rotate-0"
      viewBox="0 0 28 28"
      aria-hidden="true"
    >
      <path
        d="M6 14h14M16 8l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BusinessIllustration() {
  return (
    <figure className="w-full max-w-4xl mx-auto" aria-labelledby="biz-illu-caption">
      <div className="rounded-3xl border border-gray-100 bg-white p-5 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-5 text-center md:text-left">
          Tools you may already use · not partners
        </p>
        <div className="flex flex-col md:flex-row items-center gap-5 md:gap-6">
          <ul className="flex flex-col gap-2 w-full max-w-xs md:max-w-none md:w-auto">
            {tools.map((tool) => (
              <li
                key={tool.name}
                className="flex items-center gap-2 rounded-2xl border border-gray-100 bg-[#FAFAFA] px-3 py-2"
              >
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-white border border-gray-100">
                  <Image
                    src={tool.src}
                    alt=""
                    width={tool.width}
                    height={tool.height}
                    unoptimized={tool.unoptimized}
                    className="h-9 w-9 object-contain"
                  />
                </span>
                <span className="text-sm font-montserrat font-semibold text-gray-900">{tool.name}</span>
              </li>
            ))}
          </ul>

          <Arrow />

          <div className="w-full md:flex-1 rounded-2xl bg-gray-900 p-4 md:p-5">
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3 text-center">
              The business
            </p>
            <div className="grid grid-cols-2 gap-2">
              {["Quotes", "Follow-ups", "Bookings", "Client records"].map((label) => (
                <div
                  key={label}
                  className="rounded-xl bg-gray-800 px-3 py-4 text-center text-sm text-gray-50 font-montserrat"
                >
                  {label}
                </div>
              ))}
            </div>
          </div>

          <Arrow />

          <div className="flex flex-col items-center gap-2 shrink-0">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gray-200 bg-[#FAFAFA]" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 32 32">
                <circle cx="16" cy="11" r="5" fill="#111827" />
                <path d="M6 26c2-7 6-10 10-10s8 3 10 10" fill="#111827" />
              </svg>
            </span>
            <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-montserrat font-semibold text-emerald-800">
              Person checks
            </span>
          </div>
        </div>
      </div>
      <figcaption id="biz-illu-caption" className="mt-4 text-center text-sm text-gray-500 font-montserrat max-w-2xl mx-auto leading-relaxed">
        Grok, Gemini, and DeepSeek as tools the team may already have. The work is connecting them to quotes, follow-ups, bookings, and records — with a person checking what goes out.
      </figcaption>
    </figure>
  );
}
