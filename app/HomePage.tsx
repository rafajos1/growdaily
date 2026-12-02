import Link from "next/link";
import { ArrowRight, ClipboardCheck, EyeOff, FileText, Gauge } from "lucide-react";
import { GovScorecard } from "./build/GovScorecard";
import { caseByName, READINESS_PRICE } from "./build/content";
import { CafeArt, DashArt, QuoteArt, RoomArt } from "./components/AppArt";
import { DashPreview } from "./components/DashPreview";
import { LogoMark } from "./components/LogoMark";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber";
const btnPrimary = `inline-flex items-center justify-center gap-2 rounded-[10px] bg-amber px-5 py-3 text-sm font-bold text-amber-ink transition hover:bg-amber-hover ${focus}`;
const CALL = "/build#idea";

/** The two first steps, shown right after the Dashwise sample: the paid readiness check, then the free kit as the safety layer. */
const FIRST_STEPS = [
  { price: `$${READINESS_PRICE.flat} flat`, name: "Data & AI readiness check", Icon: Gauge, href: "/build/ai-readiness-check", cta: "See the readiness check", accent: true, text: `Get one real answer from your own data, and know where you stand with AI, in about two weeks: a staff survey that finds hidden AI use, your main tools rated, your top 3 risks and a 30-day plan. The full $${READINESS_PRICE.flat} counts toward AI governance if you book within ${READINESS_PRICE.creditDays} days.` },
  { price: "Free", name: "AI governance kit", Icon: ClipboardCheck, href: "/apps/governwise", cta: "Build your free kit", accent: false, text: "The safety layer: list the AI tools your team uses and get an AI register, a ready-to-adopt policy and a one-page summary for your leaders, in about 15 minutes." },
];

/** Free guides for the safety layer: the two questions leaders ask first. */
const START = [
  { label: "Free guide", name: "AI policy template", Icon: FileText, href: "/learn/ai-policy-template", cta: "Read the guide", text: "What a simple AI policy should cover, with a template you can copy and adapt for your team." },
  { label: "Free guide", name: "What is shadow AI?", Icon: EyeOff, href: "/learn/what-is-shadow-ai", cta: "Read the guide", text: "Why your people are already using AI you don't know about, and how to bring it into the open without banning it." },
];

/** Four apps we built, shown with their card art as proof of what's possible. */
const SHOWCASE = [
  { name: "Dashwise", Art: DashArt, who: "AI dashboards" },
  { name: "Quotewise", Art: QuoteArt, who: "Trades & services" },
  { name: "Cafewise", Art: CafeArt, who: "Coffee shops" },
  { name: "Roomwise", Art: RoomArt, who: "Churches, offices & spaces" },
].map((s) => ({ ...s, ...caseByName(s.name) }));

const STEPS = [
  { title: "A free 20-minute call", text: "Tell us which questions you wish your numbers could answer and how your team uses AI today. We'll say honestly what needs attention and what doesn't." },
  { title: "Your first answer, safely", text: "We answer one real question from your own data, with private details removed first, and find every AI tool your team already uses." },
  { title: "Clear rules, then more answers", text: "A short AI policy and training so people actually follow it. Then we help your team build dashboards and tools on your own data, safely." },
];

export function HomePage() {
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <header className="mx-auto flex h-20 max-w-6xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <LogoMark className="h-8 w-8" />
          GrowDaily
        </Link>
        <nav className="flex items-center gap-1 text-sm font-semibold text-muted">
          <Link href="/learn" className="rounded-lg px-3 py-2 hover:text-fg">Learn</Link>
          <Link href="/about" className="hidden rounded-lg px-3 py-2 hover:text-fg sm:block">About</Link>
          <Link href={CALL} className="ml-1 rounded-lg bg-amber/15 px-3 py-2 text-amber hover:bg-amber/25">Free call</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl">
        <section className="pb-20 pt-10 lg:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-down" aria-hidden />
            AI for businesses and nonprofits, with guardrails
          </p>
          <h1 className="mt-6 max-w-[18ch] text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] [text-wrap:balance] sm:text-6xl lg:text-7xl">
            Get answers from your numbers. <span className="text-amber">Without leaking your data.</span>
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg text-soft sm:text-xl">
            Ask your spreadsheets and reports questions in plain English and get answers in minutes. We set it up with simple guardrails: what stays in house, which tools are approved, and when a person checks the answer. From someone who spent years leading Databricks and data projects for large companies.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="#dashboards" className={btnPrimary}>
              See it on a sample café&apos;s numbers <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href={CALL} className={`rounded text-sm font-semibold text-amber hover:underline ${focus}`}>
              Or book a free 20-minute call
            </Link>
          </div>
        </section>

        <DashPreview />

        <section id="first-steps" aria-labelledby="first-steps-heading" className="scroll-mt-8 pb-20">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Start here</p>
          <h2 id="first-steps-heading" className="mt-2 text-3xl font-extrabold tracking-tight">Get your first answer, safely</h2>
          <ul className="mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
            {FIRST_STEPS.map((e) => (
              <li key={e.name}>
                <Link href={e.href} className={`group flex h-full flex-col rounded-2xl border bg-panel p-6 transition hover:border-[#35507a] ${e.accent ? "border-amber/40" : "border-line"} ${focus}`}>
                  <span className="flex items-center justify-between gap-3">
                    <e.Icon className="h-6 w-6 text-amber" aria-hidden />
                    <span className="rounded-full bg-amber/15 px-2.5 py-0.5 font-mono text-xs font-bold text-amber">{e.price}</span>
                  </span>
                  <span className="mt-4 text-2xl font-extrabold tracking-tight">{e.name}</span>
                  <span className="mt-2 flex-1 text-soft">{e.text}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber">
                    {e.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="text-sm text-muted">Rather talk it through first?</span>
            <Link href={CALL} className={btnPrimary}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <section id="apps" aria-labelledby="apps-heading" className="scroll-mt-8 pb-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Then put AI to work</p>
              <h2 id="apps-heading" className="mt-2 text-3xl font-extrabold tracking-tight">What your team can build once it&apos;s safe</h2>
            </div>
            <Link href="/build#work" className="text-sm font-semibold text-amber hover:underline">See all our apps</Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SHOWCASE.map((t) => (
              <li key={t.name}>
                <Link href={t.href} className={`group flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition hover:border-[#35507a] ${focus}`}>
                  <span className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: t.color }}>{t.who}</span>
                  <span className="mt-2 flex items-center gap-2 text-2xl font-extrabold tracking-tight">
                    {t.name}
                    {t.beta && <span className="rounded-full bg-[#a3d35c] px-2 py-0.5 text-[10px] font-bold tracking-normal text-[#17220a]">New · Beta</span>}
                  </span>
                  <span className="-mx-2 my-4 block rounded-xl border border-hairline bg-sunken px-4 py-5">
                    <t.Art color={t.color} />
                  </span>
                  <span className="flex-1 text-sm text-soft">{t.ai}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: t.color }}>
                    Try {t.name} free <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how-heading" className="pb-20">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">How it works</p>
          <h2 id="how-heading" className="mt-2 text-3xl font-extrabold tracking-tight">Three simple steps</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-panel p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber/15 font-mono text-sm font-bold text-amber">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <GovScorecard />

        <section id="start" aria-labelledby="start-heading" className="scroll-mt-8 pb-20">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Free guides</p>
          <h2 id="start-heading" className="mt-2 text-3xl font-extrabold tracking-tight">Get your AI house in order, free</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {START.map((e) => (
              <li key={e.name}>
                <Link href={e.href} className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition hover:border-[#35507a]">
                  <e.Icon className="h-6 w-6 text-amber" aria-hidden />
                  <span className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">{e.label}</span>
                  <span className="mt-1 text-2xl font-extrabold tracking-tight">{e.name}</span>
                  <span className="mt-3 flex-1 text-soft">{e.text}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber">
                    {e.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="me-heading" className="pb-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Hi, I&apos;m Rafael</p>
            <h2 id="me-heading" className="mt-2 text-3xl font-extrabold tracking-tight">Stretched thin? I&apos;ve been there.</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-soft">
              <p>
                Most leaders I talk to have the same problem: too much busywork, too little time, and no idea which AI tools are worth trusting with their people or their data.
              </p>
              <p>
                My background is in governance. I have extensive experience leading complex data platform projects, including enterprise AI, and moving new technology out of pilots and into everyday use. I also build with AI every day, including every app on this site.
              </p>
              <p>
                So we start with what&apos;s really happening: the AI tools your people already use and the information that goes into them. Then we set simple rules your team will actually follow, and help you put AI to work, so you can launch AI without regret and focus on what matters most.
              </p>
            </div>
            <Link href="/about" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber hover:underline">
              More about me <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <section className="pb-24">
          <div className="rounded-2xl border border-amber/30 bg-amber/[0.05] p-6 sm:p-10">
            <h2 className="text-3xl font-extrabold tracking-tight">Start with a free 20-minute call</h2>
            <p className="mt-2 max-w-[56ch] text-muted">Tell us how your team uses AI today. No cost, no pressure, and an honest answer about what needs attention.</p>
            <Link href={CALL} className={`${btnPrimary} mt-6`}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl border-t border-hairline py-8 text-sm text-muted">
        <nav aria-label="More from GrowDaily" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/apps/governwise" className="hover:text-fg">Free AI governance kit</Link>
          <Link href="/build/ai-governance" className="hover:text-fg">AI governance</Link>
          <Link href="/learn" className="hover:text-fg">Free guides</Link>
          <Link href="/build" className="hover:text-fg">Services</Link>
          <Link href="/build/businesses" className="hover:text-fg">For businesses</Link>
          <Link href="/build/nonprofits" className="hover:text-fg">For nonprofits</Link>
          <Link href="/build/churches" className="hover:text-fg">For churches</Link>
          <Link href="/faith" className="hover:text-fg">Faith</Link>
          <Link href="/about" className="hover:text-fg">About</Link>
          <a href="mailto:hello@growdaily.ai" className="hover:text-fg">Contact: hello@growdaily.ai</a>
          <Link href="/privacy" className="hover:text-fg">Privacy</Link>
        </nav>
        <p className="mt-4 font-mono text-xs text-dim">© {new Date().getFullYear()} GrowDaily</p>
      </footer>
    </div>
  );
}
