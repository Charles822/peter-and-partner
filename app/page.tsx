import React from 'react';
import Image from 'next/image';
import { Code2, Bolt, FileText, Activity, Zap, Monitor, Database, MapPin, CalendarDays, ClipboardList, StickyNote, Building2, Store } from 'lucide-react';
import { HeroTerminal } from './components/HeroTerminal';
import { BusinessIllustration } from './components/BusinessIllustration';
import { FaqSection } from './components/FaqSection';
import { faqJsonLd } from './faq-data';
import { ASSESSMENT_PATH, BRAND_NAME, CAL_BOOKING_URL, MONTHLY_PRICE, ROLE_LABEL } from '@/lib/brand';
import { professionalServiceJsonLd } from '@/lib/seo-jsonld';

function ClientLogo({ src, alt }: { src: string; alt: string }) {
  const isSvg = src.endsWith(".svg");
  return (
    <div className="mb-6 flex h-14 items-center">
      <Image
        src={src}
        alt={alt}
        width={220}
        height={64}
        unoptimized={isSvg}
        className="max-h-14 w-auto max-w-[220px] object-contain object-left"
      />
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd()) }}
      />
      {/* Navbar */}
      <div className="fixed top-6 left-0 right-0 z-[200] isolate flex justify-center px-4 animate-fade-up">
        <nav className="glass-nav border border-gray-200/60 rounded-full pl-5 pr-2 py-2 flex items-center gap-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
          <a href="#" className="group flex items-center gap-2 text-sm text-gray-800 hover:text-black transition-colors">
            <div className="bg-black text-white p-1 rounded-md">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="font-montserrat font-semibold tracking-tight whitespace-nowrap">{BRAND_NAME}</span>
          </a>

          <div className="h-4 w-px bg-gray-200"></div>

          <div className="hidden lg:flex items-center gap-4 text-sm font-medium text-gray-500 font-montserrat">
            <a href={ASSESSMENT_PATH} className="hover:text-black transition-colors text-nowrap">Readiness check</a>
            <a href="#health-check" className="hover:text-black transition-colors">Free Health Check</a>
            <a href="#ladder" className="hover:text-black transition-colors text-nowrap">The Ladder</a>
            <a href="#audience" className="hover:text-black transition-colors">Who it is for</a>
            <a href="#compare" className="hover:text-black transition-colors">Compare</a>
            <a href="#team" className="hover:text-black transition-colors">Team</a>
            <a href="#clients" className="hover:text-black transition-colors">Clients</a>
            <a href="/cess" className="hover:text-black transition-colors text-nowrap">CEF search</a>
            <a href="#faq" className="hover:text-black transition-colors">FAQ</a>
            <a href="#book" className="hover:text-black transition-colors flex items-center gap-1">
              Contact
              <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-tighter">LIVE</span>
            </a>
          </div>

          <div className="h-4 w-px bg-gray-200 hidden lg:block"></div>

          <a
            href={ASSESSMENT_PATH}
            className="group bg-black text-white text-xs px-4 py-2.5 rounded-full hover:bg-gray-800 hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 font-montserrat font-medium shadow-lg shadow-black/10 text-nowrap whitespace-nowrap"
          >
            Start readiness check
          </a>
        </nav>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto pt-32 px-6 pb-20">

        {/* Hero Section — content on page background, no outer card */}
        <div className="relative overflow-hidden py-8 md:py-14 lg:py-16">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

          <div className="flex flex-col items-center text-center relative z-10 max-w-4xl mx-auto">

            {/* Badge */}
            <div className="animate-fade-up delay-100 inline-flex items-center gap-2 bg-gray-50 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-mono mb-8 hover:bg-white hover:shadow-sm transition-all cursor-default text-center max-w-[calc(100vw-2rem)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {ROLE_LABEL.toUpperCase()} · MACAO
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up delay-200 text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight mb-8 text-gray-900 font-medium font-serif">
              An AI engineer in your Macao office, <span className="italic text-gray-400">every week.</span>
            </h1>

            {/* Description */}
            <p className="animate-fade-up delay-300 text-lg md:text-xl text-gray-500 leading-relaxed max-w-2xl mb-10 font-montserrat font-medium text-balance">
              Not a consultancy. One engineer who works inside your team, learns how the business runs, and ships on your own systems — the tools you already use.
            </p>

            {/* Buttons */}
            <div className="animate-fade-up delay-500 flex flex-wrap justify-center gap-4 w-full">
              <a
                href={ASSESSMENT_PATH}
                className="bg-gray-900 text-white pl-6 pr-5 py-3.5 rounded-xl text-sm hover:bg-black hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 font-montserrat font-medium shadow-xl shadow-gray-900/20"
              >
                Macao AI Readiness Check
                <Bolt className="w-4 h-4" />
              </a>
              <a
                href="#ladder"
                className="bg-white border border-gray-200 text-gray-600 px-6 py-3.5 rounded-xl text-sm hover:border-gray-400 hover:text-gray-900 transition-all duration-300 font-montserrat font-medium flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                See Our Process
              </a>
            </div>

            <HeroTerminal />
          </div>
        </div>

        <div className="py-8 md:py-12">
          <BusinessIllustration />
        </div>

        <div id="facts" className="py-8 scroll-mt-28">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-3xl bg-white border border-gray-100 p-6 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Who runs it</p>
              <p className="font-montserrat font-semibold text-gray-900 mb-1">One {ROLE_LABEL}</p>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">One engineer. Not a bench, not a pool of people you never meet.</p>
            </div>
            <div className="rounded-3xl bg-white border border-gray-100 p-6 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Where it runs</p>
              <p className="font-montserrat font-semibold text-gray-900 mb-1">Your Macao office</p>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">One agreed day a week, on site, in the tools you already use.</p>
            </div>
            <div className="rounded-3xl bg-white border border-gray-100 p-6 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">What you keep</p>
              <p className="font-montserrat font-semibold text-gray-900 mb-1">Your systems</p>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">The work is built into the tools you already run. You keep them.</p>
            </div>
            <div className="rounded-3xl bg-white border border-gray-100 p-6 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">What it costs</p>
              <p className="font-montserrat font-semibold text-gray-900 mb-1">{MONTHLY_PRICE} a month</p>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">One day a week. The readiness check and the 20-minute health check are free.</p>
            </div>
          </div>
        </div>

        <div id="situation" className="py-16 md:py-20 scroll-mt-28">
          <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4 text-center">How it actually looks</p>
          <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-6 font-serif text-center max-w-3xl mx-auto">
            Gemini came with Workspace. Copilot came with Microsoft 365.
          </h2>
          <p className="text-center text-gray-500 font-montserrat max-w-2xl mx-auto mb-12 leading-relaxed">
            A few people use it. Most don&apos;t. Someone keeps asking what the plan is. That is a normal starting point for a professional-services firm or a local shop in Macao — not a failure.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="rounded-3xl bg-white border border-gray-100 p-8 text-left">
              <h3 className="font-montserrat font-semibold text-gray-900 mb-3">License everyone</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                Seats go out company-wide. A handful of people keep using them. Nobody can say what changed in the week&apos;s real work — quotes, follow-ups, bookings, records.
              </p>
            </div>
            <div className="rounded-3xl bg-white border border-gray-100 p-8 text-left">
              <h3 className="font-montserrat font-semibold text-gray-900 mb-3">Hand it to the most curious person</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                They are good with the tools. They do not own the process, so it stays on their desk. The rest of the team still works in WhatsApp, email, and spreadsheets.
              </p>
            </div>
          </div>
        </div>

        {/* Tech Stack Marquee */}
        <div className="w-full py-12 mt-4 border-b border-gray-100 marquee-mask relative overflow-hidden">
          <div className="flex w-[200%] animate-infinite-scroll">
              <div className="flex items-center justify-around w-1/2 gap-12 px-8">
                  <span className="font-semibold text-lg font-montserrat opacity-50">Next.js</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">AI Agents</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">CRM</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">WhatsApp</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">SAP Integration</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">OpenClaw</span>
              </div>
               <div className="flex items-center justify-around w-1/2 gap-12 px-8">
                  <span className="font-semibold text-lg font-montserrat opacity-50">Next.js</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">AI Agents</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">CRM</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">WhatsApp</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">SAP Integration</span>
                  <span className="font-semibold text-lg font-montserrat opacity-50">OpenClaw</span>
              </div>
          </div>
        </div>

        <div id="audience" className="py-16 md:py-24 scroll-mt-28">
          <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-4 font-serif text-center">
            Two kinds of business. Same weekly day.
          </h2>
          <p className="text-center text-gray-500 font-montserrat max-w-2xl mx-auto mb-12 leading-relaxed">
            Each month adds a layer to systems that already work. That is the opposite of an agency that sells a project and leaves.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-gray-100 p-8 md:p-10 text-left">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6">
                <Building2 className="w-6 h-6 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold font-montserrat text-gray-900 mb-3">Professional services</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                Firms and small studios where the week is quotes, follow-ups, candidate and client updates. The engineer sits with how that work actually moves, then builds into the tools the team already uses — not a new product they have to log into.
              </p>
            </div>
            <div className="rounded-3xl bg-white border border-gray-100 p-8 md:p-10 text-left">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6">
                <Store className="w-6 h-6 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold font-montserrat text-gray-900 mb-3">Brick-and-mortar</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                Local businesses where bookings, invoices, and client records still live in WhatsApp, email, or a spreadsheet. Same mechanic: one day a week in the office, work that stays in your systems when the day ends.
              </p>
            </div>
          </div>
        </div>

        {/* The Digital Growth Ladder Section */}
        <div id="ladder" className="py-24 scroll-mt-28">
          <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-4 font-serif text-center">The AI-building ladder</h2>
          <p className="text-center text-gray-500 font-montserrat max-w-2xl mx-auto mb-16 leading-relaxed">
            For professional-services firms and brick-and-mortar businesses that want AI in how they operate. One engineer in the office, at least weekly — not a slide deck.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
              <div className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 text-left">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Zap className="w-6 h-6 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-semibold mb-1 font-montserrat">Step 1: Make it work</h3>
                  <p className="text-sm italic text-gray-600 font-montserrat mb-3">Fix the operational basics that block AI.</p>
                  <p className="text-sm text-gray-500 leading-relaxed font-montserrat mb-4">
                      Repeated manual work, tools that do not talk to each other, and processes stuck in WhatsApp, email, or spreadsheets. Until that is sorted, AI on top of it will not help. We stabilize how the business actually runs so later work can land.
                  </p>
                  <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest">Make it work</span>
              </div>

              <div className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 text-left">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Database className="w-6 h-6 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-semibold mb-1 font-montserrat">Step 2: Connect the data</h3>
                  <p className="text-sm italic text-gray-600 font-montserrat mb-3">Give the AI something reliable to work from.</p>
                  <p className="text-sm text-gray-500 leading-relaxed font-montserrat mb-4">
                      Clean the records, tidy the CRM, and connect the systems. Customer and operations data become an asset instead of a spreadsheet gamble — the foundation agents actually need.
                  </p>
                  <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest">Connect the data</span>
              </div>

              <div className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 text-left">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Monitor className="w-6 h-6 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-semibold mb-1 font-montserrat">Step 3: Build the AI in</h3>
                  <p className="text-sm italic text-gray-600 font-montserrat mb-3">Agents and automations in real work.</p>
                  <p className="text-sm text-gray-500 leading-relaxed font-montserrat mb-4">
                      Put agents and automations into leads, support, and internal tasks — inside the tools your team already uses — and show them how to run what we ship.
                  </p>
                  <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest">Build the AI in</span>
              </div>
          </div>
        </div>

        <div id="first-month" className="py-16 md:py-20 scroll-mt-28">
          <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4 text-center">The first month</p>
          <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-4 font-serif text-center">
            What the first weeks are for
          </h2>
          <p className="text-center text-gray-500 font-montserrat max-w-2xl mx-auto mb-12 leading-relaxed">
            Same three steps as the rest of this page. No promised dates, hours saved, or results we cannot show yet. The Macao AI Readiness Check comes first, then the free 20-minute health check, then the weekly day.
          </p>
          <ol className="grid md:grid-cols-3 gap-6">
            <li className="rounded-3xl bg-white border border-gray-100 p-8 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">First weeks</p>
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-3">Make it work</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                Sit with how the week actually runs. Name the repeated manual work, the tools that do not talk, and what is still stuck in WhatsApp, email, or spreadsheets.
              </p>
            </li>
            <li className="rounded-3xl bg-white border border-gray-100 p-8 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Then</p>
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-3">Connect the data</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                Clean the records that exist, tidy the CRM if there is one, and join the systems so anything we build later has something reliable to work from.
              </p>
            </li>
            <li className="rounded-3xl bg-white border border-gray-100 p-8 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">When the ground holds</p>
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-3">Build the AI in</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                Put a first draft or automation into real work — quotes, follow-ups, bookings, internal tasks — on your systems, with a person checking the output. Then the next month adds another layer.
              </p>
            </li>
          </ol>
        </div>

        {/* Weekly mechanic + published price */}
        <div id="weekly" className="py-16 bg-white rounded-[2.5rem] border border-gray-100 p-8 md:p-12 scroll-mt-28">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            <div className="lg:w-2/5">
              <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4">The weekly mechanic</p>
              <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-4 font-serif">One agreed day a week, in the office.</h2>
              <p className="text-gray-500 font-montserrat leading-relaxed mb-8">
                Not a consultancy retainer for advice. One engineer, one day, spent building in your tools.
              </p>
              <div className="rounded-3xl bg-gray-50 border border-gray-100 p-8 text-left">
                <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Monthly retainer</p>
                <p className="text-4xl md:text-5xl font-serif text-gray-900 tracking-tight mb-2">{MONTHLY_PRICE}</p>
                <p className="text-sm text-gray-500 font-montserrat">a month · one day a week in your Macao office</p>
              </div>
            </div>
            <div className="lg:w-3/5 grid gap-6 w-full">
              <div className="flex gap-4 p-6 rounded-2xl border border-gray-100 bg-gray-50/60 text-left">
                <div className="w-11 h-11 shrink-0 bg-white border border-gray-100 rounded-xl flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h3 className="font-montserrat font-semibold text-gray-900 mb-1">Before the visit</h3>
                  <p className="text-sm text-gray-500 font-montserrat leading-relaxed">Priorities are set in advance so the day is not spent discovering the work.</p>
                </div>
              </div>
              <div className="flex gap-4 p-6 rounded-2xl border border-gray-100 bg-gray-50/60 text-left">
                <div className="w-11 h-11 shrink-0 bg-white border border-gray-100 rounded-xl flex items-center justify-center">
                  <CalendarDays className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h3 className="font-montserrat font-semibold text-gray-900 mb-1">On the day</h3>
                  <p className="text-sm text-gray-500 font-montserrat leading-relaxed">Time is spent building in the tools you already use — not presenting, not workshopping in a vacuum.</p>
                </div>
              </div>
              <div className="flex gap-4 p-6 rounded-2xl border border-gray-100 bg-gray-50/60 text-left">
                <div className="w-11 h-11 shrink-0 bg-white border border-gray-100 rounded-xl flex items-center justify-center">
                  <StickyNote className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <h3 className="font-montserrat font-semibold text-gray-900 mb-1">After</h3>
                  <p className="text-sm text-gray-500 font-montserrat leading-relaxed">A short note on what shipped and what comes next, so the following week starts from a known list.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison — claims match the offer already on the page */}
        <div id="compare" className="py-24 scroll-mt-28">
          <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-4 font-serif text-center">
            {ROLE_LABEL}, compared
          </h2>
          <p className="text-center text-gray-500 font-montserrat max-w-2xl mx-auto mb-12 leading-relaxed">
            Time to start, cost, and what stays with you. One engineer in the office — not a talent pool.
          </p>
          <div className="overflow-x-auto rounded-3xl border border-gray-100 bg-white mb-8">
            <table className="w-full min-w-[640px] text-left text-sm font-montserrat">
              <thead>
                <tr className="border-b border-gray-100 text-xs font-mono uppercase tracking-widest text-gray-400">
                  <th className="p-5 font-medium"> </th>
                  <th className="p-5 font-medium text-gray-900">This offer</th>
                  <th className="p-5 font-medium">Hiring an AI engineer</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr className="border-b border-gray-100">
                  <td className="p-5 font-medium text-gray-900">Time to start</td>
                  <td className="p-5">Macao AI Readiness Check, then a free 20-minute health check, then an agreed day in the office.</td>
                  <td className="p-5">A search, interviews, an offer, a notice period, then time to learn how this business actually runs.</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-5 font-medium text-gray-900">Cost</td>
                  <td className="p-5">{MONTHLY_PRICE} a month for one day a week. No recruiting cost on this page.</td>
                  <td className="p-5">A full-time salary and the cost of the search, committed before the first day in the stack.</td>
                </tr>
                <tr>
                  <td className="p-5 font-medium text-gray-900">What stays with you</td>
                  <td className="p-5">The systems and the work built into the tools you already use. You keep them.</td>
                  <td className="p-5">What they ship while they stay, and what they take with them if they leave.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-white border border-gray-100 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Versus a consultancy</p>
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-3">One engineer, not a bench</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                A consultancy sells advice and slide decks. A {ROLE_LABEL} is in your Macao office one day a week, building in your tools. Priorities before the visit, a short note after. Not a rotating team.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-gray-100 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Versus a full-time hire</p>
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-3">One day a week, not a headcount</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                A full-time engineer is an employee every day. This offer is {MONTHLY_PRICE} a month for one agreed day a week, without hiring full-time.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-gray-100 text-left">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Versus a tool subscription</p>
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-3">Built into tools you already use</h3>
              <p className="text-sm text-gray-500 font-montserrat leading-relaxed">
                A subscription is another product to log into. The engineer connects Grok, Gemini, or whatever you already have into quotes, follow-ups, bookings, and records — and a person checks what goes out.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div id="team" className="py-24 border-t border-gray-100 scroll-mt-28">
          <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-4 font-serif text-center">The Team</h2>
          <p className="text-center text-gray-500 font-montserrat max-w-2xl mx-auto mb-16">
            One engineer in the office, plus an AI agent that keeps strategy and follow-through tight between visits.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <article className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 text-left">
              <div className="relative aspect-[4/5] w-full max-h-80 mx-auto mb-6 overflow-hidden rounded-2xl bg-gray-100">
                <Image
                  src="/team/charles.png"
                  alt="Charles Fauchet, AI engineer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />
              </div>
              <h3 className="text-xl font-semibold mb-1 font-montserrat">Charles Fauchet</h3>
              <p className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-4">AI engineer / on-site</p>
              <p className="text-sm text-gray-500 leading-relaxed font-montserrat">
                The engineer in your Macao office: learns how the business works, then integrates and builds AI in your stack — not advice from the sidelines.
              </p>
            </article>
            <article className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 text-left">
              <div className="relative aspect-[4/5] w-full max-h-80 mx-auto mb-6 overflow-hidden rounded-2xl bg-gray-100">
                <Image
                  src="/team/peter.png"
                  alt="Peter Mason, strategy AI agent"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1 font-montserrat">Peter Mason</h3>
              <p className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-4">Strategy (AI agent)</p>
              <p className="text-sm text-gray-500 leading-relaxed font-montserrat">
                An AI agent for strategy and follow-through — briefs, priorities, and consistent notes between visits while Charles executes in the codebase. Not a consultancy layer.
              </p>
            </article>
          </div>
        </div>

        {/* Clients / Use Cases */}
        <div id="clients" className="py-24 scroll-mt-28">
          <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-16 font-serif text-center">What We&apos;ve Built</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 text-left">
              <ClientLogo src="/projects/rare.svg" alt="Rare Champagne logo" />
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-2">Rare Champagne</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-montserrat mb-4">
                From standalone CMS to database and CRM integration — one coherent data layer for catalog and customers.
              </p>
              <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest">Connect the data</span>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 text-left">
              <ClientLogo src="/projects/agence-symbiose-logo.svg" alt="Agence Symbiose logo" />
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-2">Agence Symbiose</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-montserrat mb-4">
                Lead automation — less manual triage, faster handoff from an inquiry to a qualified conversation.
              </p>
              <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest">Build the AI in</span>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 text-left">
              <ClientLogo src="/projects/voxai.png" alt="VoxAI logo" />
              <h3 className="text-lg font-semibold font-montserrat text-gray-900 mb-2">VoxAI</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-montserrat mb-4">
                Operational AI agent on OpenClaw plus workflow automation — hands-on ops support that runs around the clock.
              </p>
              <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest">Build the AI in</span>
            </div>
          </div>
        </div>

        {/* Lead Magnet Section */}
        <div id="health-check" className="py-16 bg-white rounded-[2.5rem] border border-gray-100 p-8 md:p-12 relative overflow-hidden scroll-mt-28">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <Activity className="w-64 h-64 text-gray-900" />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 relative z-10 text-left">
               <div className="max-w-3xl">
                  <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 font-medium mb-4 font-serif">Where would AI actually help?</h2>
                  <p className="text-gray-500 font-montserrat leading-relaxed">
                    Start with the Macao AI Readiness Check, then book a free 20-minute health check if a meeting can add value. For professional-services firms and brick-and-mortar operators. We map where AI would actually help in how you work — and what has to be fixed first. Not a sales deck. Zero cost. Zero obligation.
                  </p>
               </div>
               <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full shrink-0 border border-emerald-100/80">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Macao · 20 minutes
               </div>
          </div>

          <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-6 relative z-10">What we check in the health check</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              <div className="text-left p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col h-full">
                  <div className="mb-4">
                    <Zap className="w-9 h-9 text-gray-900" />
                  </div>
                  <h3 className="font-montserrat font-semibold text-gray-900 mb-2">Make it work</h3>
                  <p className="text-sm text-gray-500 font-montserrat leading-relaxed flex-1">
                    Repeated manual work, tools that do not talk to each other, and processes stuck in WhatsApp, email, or spreadsheets.
                  </p>
                  <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest mt-4">Fix first</span>
              </div>
              <div className="text-left p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col h-full">
                  <div className="mb-4">
                    <Database className="w-9 h-9 text-gray-900" />
                  </div>
                  <h3 className="font-montserrat font-semibold text-gray-900 mb-2">Connect the data</h3>
                  <p className="text-sm text-gray-500 font-montserrat leading-relaxed flex-1">
                    Records, CRM hygiene, and whether systems actually talk — so any later AI has something reliable to work from.
                  </p>
                  <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest mt-4">Foundation</span>
              </div>
              <div className="text-left p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col h-full">
                  <div className="mb-4">
                    <Monitor className="w-9 h-9 text-gray-900" />
                  </div>
                  <h3 className="font-montserrat font-semibold text-gray-900 mb-2">Build the AI in</h3>
                  <p className="text-sm text-gray-500 font-montserrat leading-relaxed flex-1">
                    Where agents or automations belong in real work — leads, support, internal tasks — once the ground is solid.
                  </p>
                  <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest mt-4">Where AI helps</span>
              </div>
              <div className="text-left p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col h-full">
                  <div className="mb-4">
                    <MapPin className="w-9 h-9 text-gray-900" />
                  </div>
                  <h3 className="font-montserrat font-semibold text-gray-900 mb-2">How we work</h3>
                  <p className="text-sm text-gray-500 font-montserrat leading-relaxed flex-1">
                    One engineer inside the team, one agreed day a week in your Macao office, shipping on your own systems — if there is a real fit.
                  </p>
                  <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest mt-4">On-site · one day / week</span>
              </div>
          </div>

          <p className="mt-10 text-gray-600 font-montserrat text-sm md:text-base leading-relaxed max-w-3xl relative z-10">
            You leave with a short prioritized readout — where AI would actually help, and what has to be fixed first.{" "}
            <a
              href={ASSESSMENT_PATH}
              className="text-gray-900 font-medium underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
            >
              Take the readiness check first
            </a>
            , then{" "}
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 font-medium underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
            >
              book the health check
            </a>.
          </p>
        </div>

        <FaqSection />

        {/* Footer */}
        <div id="book" className="py-20 border-t border-gray-200 mt-12 text-center scroll-mt-28">
          <h2 className="text-3xl font-medium mb-6 font-serif text-gray-900">Ready to put an engineer in the office?</h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto font-montserrat font-medium leading-relaxed">
            Start with the Macao AI Readiness Check. If a meeting can add value, book the free 20-minute health check after.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
              <a
                href={ASSESSMENT_PATH}
                className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors inline-flex items-center justify-center gap-2 font-montserrat"
              >
                  Take the readiness check
              </a>
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-gray-200 text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-50 transition-colors font-montserrat inline-flex items-center justify-center"
              >
                  Book 20 minutes
              </a>
              <a
                href="mailto:peter_mason@agentmail.to"
                className="bg-white border border-gray-200 text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-50 transition-colors font-montserrat inline-flex items-center justify-center"
              >
                  Email Peter
              </a>
          </div>
          <div className="mt-10 space-y-2 text-sm text-gray-500 font-montserrat">
            <p>
              <a href="/cess" className="text-gray-700 hover:text-black underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900">
                CEF course search (unofficial)
              </a>
              {" "}— keyword search for continuing education courses (English).
            </p>
          </div>
          <div className="mt-12 space-y-1 text-sm text-gray-500 font-montserrat">
            <p className="font-medium text-gray-700">54 Rua Pedro Coutinho, Edf Hoi Fai, Macao</p>
          </div>
          <p className="mt-8 text-xs text-gray-400 font-mono uppercase tracking-widest">
             © 2026 {BRAND_NAME} • An AI engineer in your Macao office, every week.
          </p>
        </div>
      </main>
    </>
  );
}
