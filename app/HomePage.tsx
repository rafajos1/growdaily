import Link from "next/link";
import { ArrowRight, Check, ClipboardCheck } from "lucide-react";
import { SPRINT_PRICE } from "./build/content";
import { DashPreview } from "./components/DashPreview";
import { LogoMark } from "./components/LogoMark";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber";
const btnPrimary = `inline-flex items-center justify-center gap-2 rounded-[10px] bg-amber px-5 py-3 text-sm font-bold text-amber-ink transition hover:bg-amber-hover ${focus}`;
const CALL = "/build#idea";
const SPRINT = "/build/spreadsheet-to-dashboard-sprint";
/** The teardown call books through the sprint page's form, so the right option is already picked. */
const TEARDOWN = `${SPRINT}#idea`;

/** The sprint in four one-line promises; the full scope and day-by-day plan live on its own page. */
const SPRINT_POINTS = [
  "Your key numbers and trend charts, compared with last week",
  "A \"what changed this week\" summary and plain-English questions",
  "Private details removed first, plus a 1-page AI and data rulebook",
  "Done in 5 business days, with about an hour of your time",
];

/**
 * The home page has one job: get a visitor to try the demo or book the free call.
 * Five blocks only: hero, the Dashwise sample, the sprint, a short founder note and the call.
 * The apps, the three steps, the governance scorecard and the free guides live on /build,
 * /build/ai-governance and /learn.
 */
export function HomePage() {
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between sm:h-20">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <LogoMark className="h-8 w-8" />
          GrowDaily
        </Link>
        <nav className="flex items-center text-sm font-semibold text-muted sm:gap-1">
          <Link href="/build" className="rounded-lg px-2 py-2 hover:text-fg sm:px-3">Services</Link>
          <Link href="/apps/governwise" className="rounded-lg px-2 py-2 hover:text-fg sm:px-3">AI kit</Link>
          <Link href="/learn" className="hidden rounded-lg px-3 py-2 hover:text-fg sm:block">Learn</Link>
          <Link href="/about" className="hidden rounded-lg px-3 py-2 hover:text-fg md:block">About</Link>
          <Link href={CALL} className="ml-1 rounded-lg bg-amber/15 px-2.5 py-2 text-amber hover:bg-amber/25 sm:px-3">Free call</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl">
        <section className="pb-10 pt-4 sm:pb-20 sm:pt-10 lg:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-down" aria-hidden />
            AI for businesses and nonprofits, with guardrails
          </p>
          <h1 className="mt-4 max-w-[18ch] text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance] sm:mt-6 sm:text-6xl lg:text-7xl">
            Get answers from your numbers. <span className="text-amber">Without leaking your data.</span>
          </h1>
          <p className="mt-4 max-w-[58ch] text-base text-soft sm:mt-6 sm:text-xl">
            Ask your spreadsheets questions in plain English and see what changed this week, without pasting private data into free AI tools. Set up in 5 business days by someone who spent years leading Databricks and data projects for large companies.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
            <Link href={TEARDOWN} className={btnPrimary}>
              Book a free CSV teardown <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/apps/dashwise" className={`rounded text-sm font-semibold text-amber hover:underline ${focus}`}>
              Or try the live demo
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted">Free, 20 minutes, and no sales pitch. We look at one of your exports together, using a sample or anonymized file, not real customer or donor records.</p>
        </section>

        <DashPreview />

        <section id="sprint" aria-labelledby="sprint-heading" className="scroll-mt-8 pb-10 sm:pb-20">
          <div className="rounded-2xl border border-amber/40 bg-panel p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Start here</p>
              <span className="rounded-full bg-amber/15 px-2.5 py-0.5 font-mono text-xs font-bold text-amber">${SPRINT_PRICE.flat} flat</span>
            </div>
            <h2 id="sprint-heading" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Spreadsheet-to-Dashboard Sprint</h2>
            <p className="mt-2 max-w-[60ch] text-soft">Stop spending hours every week turning spreadsheets into a report. We turn the exports you already pull into your own AI dashboard.</p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {SPRINT_POINTS.map((x) => (
                <li key={x} className="flex gap-2.5 text-sm text-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href={SPRINT} className={btnPrimary}>
                See the sprint <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <span className="text-sm text-muted">
                The full ${SPRINT_PRICE.flat} counts toward AI governance if you book within {SPRINT_PRICE.creditDays} days.
              </span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/apps/governwise" className={`inline-flex items-center gap-1.5 rounded font-semibold text-soft hover:text-fg hover:underline ${focus}`}>
              <ClipboardCheck className="h-4 w-4 text-amber" aria-hidden /> The safety layer: build your free AI governance kit
            </Link>
            <Link href="/build#work" className={`inline-flex items-center gap-1.5 rounded font-semibold text-soft hover:text-fg hover:underline ${focus}`}>
              More apps we&apos;ve built <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/start" className={`inline-flex items-center gap-1.5 rounded font-semibold text-soft hover:text-fg hover:underline ${focus}`}>
              Chat with Ivy: see if our AI governance workshop fits your team <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <section aria-labelledby="me-heading" className="pb-10 sm:pb-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Hi, I&apos;m Rafael</p>
            <h2 id="me-heading" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Big-company data work, sized for you</h2>
            <p className="mt-3 text-base leading-relaxed text-soft sm:text-lg">
              I&apos;ve been in technology leadership since 2003, and for about six years I&apos;ve led AI and cloud data platform work for large organizations, including Databricks modernization for a healthcare client whose program grew from 1 to 14 agile teams. Now I bring that same care with private data to businesses, nonprofits and churches.
            </p>
            <Link href="/about" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-amber hover:underline">
              More about me <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <section className="pb-16 sm:pb-24">
          <div className="rounded-2xl border border-amber/30 bg-amber/[0.05] p-5 sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">See your numbers in a dashboard, free</h2>
            <p className="mt-2 max-w-[56ch] text-muted">A free 20-minute look at one of your exports, with no sales pitch. Bring a sample or anonymized spreadsheet and we&apos;ll show you what it could answer, and tell you honestly whether the sprint fits.</p>
            <Link href={TEARDOWN} className={`${btnPrimary} mt-6`}>
              Book a free CSV teardown <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl border-t border-hairline py-8 text-sm text-muted">
        <nav aria-label="More from GrowDaily" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href={SPRINT} className="hover:text-fg">Spreadsheet-to-Dashboard Sprint</Link>
          <Link href="/apps/governwise" className="hover:text-fg">Free AI governance kit</Link>
          <Link href="/build/ai-governance" className="hover:text-fg">AI governance</Link>
          <Link href="/build#work" className="hover:text-fg">Our apps</Link>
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
