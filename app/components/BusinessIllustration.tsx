/** Tools the business may already use, wired into daily work — not partner logos. */
export function BusinessIllustration() {
  return (
    <figure className="w-full max-w-4xl mx-auto" aria-labelledby="biz-illu-caption">
      <div className="rounded-3xl border border-gray-100 bg-white p-4 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-x-auto">
        <svg
          viewBox="0 0 760 280"
          className="w-full h-auto"
          role="img"
          aria-label="Grok and Gemini as tools connected into quotes, follow-ups, bookings, and client records, with a person checking the output."
        >
          <text x="20" y="22" fill="#9ca3af" fontFamily="ui-monospace, monospace" fontSize="10" letterSpacing="1.2">
            TOOLS YOU MAY ALREADY USE
          </text>

          <rect x="20" y="40" width="130" height="52" rx="12" fill="#FAFAFA" stroke="#e5e7eb" />
          <text x="85" y="71" textAnchor="middle" fill="#111827" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="15" fontWeight="600">
            Grok
          </text>
          <rect x="20" y="108" width="130" height="52" rx="12" fill="#FAFAFA" stroke="#e5e7eb" />
          <text x="85" y="139" textAnchor="middle" fill="#111827" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="15" fontWeight="600">
            Gemini
          </text>
          <text x="85" y="188" textAnchor="middle" fill="#9ca3af" fontFamily="ui-monospace, monospace" fontSize="9">
            not partners — tools
          </text>

          <line x1="150" y1="66" x2="210" y2="66" stroke="#d1d5db" strokeWidth="1.5" />
          <polygon points="210,62 220,66 210,70" fill="#d1d5db" />
          <line x1="150" y1="134" x2="210" y2="134" stroke="#d1d5db" strokeWidth="1.5" />
          <polygon points="210,130 220,134 210,138" fill="#d1d5db" />

          <rect x="230" y="36" width="280" height="208" rx="16" fill="#111827" />
          <text x="370" y="62" textAnchor="middle" fill="#9ca3af" fontFamily="ui-monospace, monospace" fontSize="10" letterSpacing="1.2">
            THE BUSINESS
          </text>
          <rect x="250" y="78" width="110" height="64" rx="10" fill="#1f2937" />
          <text x="305" y="115" textAnchor="middle" fill="#f9fafb" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13">
            Quotes
          </text>
          <rect x="380" y="78" width="110" height="64" rx="10" fill="#1f2937" />
          <text x="435" y="115" textAnchor="middle" fill="#f9fafb" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13">
            Follow-ups
          </text>
          <rect x="250" y="156" width="110" height="64" rx="10" fill="#1f2937" />
          <text x="305" y="193" textAnchor="middle" fill="#f9fafb" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13">
            Bookings
          </text>
          <rect x="380" y="156" width="110" height="64" rx="10" fill="#1f2937" />
          <text x="435" y="188" textAnchor="middle" fill="#f9fafb" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="12">
            Client records
          </text>

          <line x1="510" y1="140" x2="568" y2="140" stroke="#d1d5db" strokeWidth="1.5" />
          <polygon points="568,136 578,140 568,144" fill="#d1d5db" />

          <circle cx="640" cy="108" r="28" fill="#FAFAFA" stroke="#e5e7eb" />
          <circle cx="640" cy="100" r="10" fill="#111827" />
          <path d="M618 128c4-14 14-22 22-22s18 8 22 22" fill="#111827" />
          <rect x="586" y="148" width="108" height="44" rx="10" fill="#ecfdf5" stroke="#a7f3d0" />
          <text x="640" y="175" textAnchor="middle" fill="#065f46" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="12" fontWeight="600">
            Person checks
          </text>
        </svg>
      </div>
      <figcaption id="biz-illu-caption" className="mt-4 text-center text-sm text-gray-500 font-montserrat max-w-2xl mx-auto leading-relaxed">
        Grok and Gemini as tools the team may already have. The work is connecting them to quotes, follow-ups, bookings, and records — with a person checking what goes out.
      </figcaption>
    </figure>
  );
}
