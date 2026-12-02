import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Check } from "lucide-react";
import type { Interest, OrgType } from "../../lib/build/idea";
import { AUDIENCES, PRINCIPLES, PROCESS, SERVICE_PAGES, SERVICES, type CaseStudy } from "./content";
import { BOOKING_URL, CONTACT_EMAIL } from "../../lib/build/contact";
import { IdeaForm } from "./IdeaForm";
import { CafeArt, ChurchArt, DashArt, FindArt, HabitArt, MealArt, MoodArt, PilotArt, PlanArt, QuoteArt, RoomArt, SpendArt } from "../components/AppArt";
import { QuoteButton } from "./QuoteButton";
import { LogoMark } from "../components/LogoMark";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber";
export const btnPrimary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-amber px-5 text-base font-bold text-[#2a1c05] transition hover:brightness-110 ${focus}`;
export const btnSecondary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-line bg-raised px-5 text-base font-semibold text-fg transition hover:bg-[#24364f] ${focus}`;
export const eyebrow = "font-mono text-xs uppercase tracking-[0.14em] text-muted";

export function BuildHeader() {
  return (
    <header className="mx-auto flex min-h-20 max-w-6xl flex-wrap items-center justify-between gap-2 py-3">
      <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
        <LogoMark className="h-8 w-8" />
        GrowDaily
      </Link>
      <nav aria-label="Build with GrowDaily" className="flex items-center gap-1 text-sm font-semibold text-muted">
        <Link href="/learn" className="rounded-lg px-3 py-2 hover:text-fg">
          Learn
        </Link>
        <Link href="/build#services" className="rounded-lg px-3 py-2 hover:text-fg">
          Services
        </Link>
        <Link href="/build#work" className="hidden rounded-lg px-3 py-2 hover:text-fg sm:block">
          Our work
        </Link>
        <Link href="/build#idea" className="rounded-lg bg-amber/15 px-3 py-2 text-amber hover:bg-amber/25">
          Free call
        </Link>
      </nav>
    </header>
  );
}

export function BuildFooter() {
  return (
    <footer className="mx-auto max-w-6xl border-t border-hairline py-8 text-sm text-muted">
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <Link href="/apps/governwise" className="hover:text-fg">
          Free AI governance kit
        </Link>
        <Link href="/learn/what-is-ai-governance" className="hover:text-fg">
          What is AI governance?
        </Link>
        <Link href="/learn" className="hover:text-fg">
          Learn AI at work
        </Link>
        <Link href="/learn/ai-policy-template" className="hover:text-fg">
          AI policy template
        </Link>
        <Link href="/build" className="hover:text-fg">
          Services
        </Link>
        {SERVICE_PAGES.map((p) => (
          <Link key={p.slug} href={`/build/${p.slug}`} className="hover:text-fg">
            {p.label}
          </Link>
        ))}
        {AUDIENCES.map((a) => (
          <Link key={a.slug} href={`/build/${a.slug}`} className="hover:text-fg">
            For {a.label.toLowerCase()}
          </Link>
        ))}
        <Link href="/build#work" className="hover:text-fg">
          Free apps we&apos;ve built
        </Link>
        <Link href="/about" className="hover:text-fg">
          About
        </Link>
        <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-fg">
          Contact: {CONTACT_EMAIL}
        </a>
        <Link href="/privacy" className="hover:text-fg">
          Privacy
        </Link>
      </div>
      <p className="mt-4 font-mono text-xs text-dim">© {new Date().getFullYear()} GrowDaily</p>
    </footer>
  );
}

const CASE_ART: Record<string, (p: { color: string }) => React.JSX.Element> = {
  Dashwise: DashArt,
  Pilotwise: PilotArt,
  Spendwise: SpendArt,
  Habitwise: HabitArt,
  Planwise: PlanArt,
  Roomwise: RoomArt,
  Quotewise: QuoteArt,
  Cafewise: CafeArt,
  Moodwise: MoodArt,
  Ask: ChurchArt,
  Mealwise: MealArt,
  "Church library assistant": ChurchArt,
  "Find a church": FindArt,
};

export function CaseCard({ c }: { c: CaseStudy }) {
  const Art = CASE_ART[c.name];
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-panel p-6">
      {Art && (
        <div className="-mx-2 mb-5 rounded-xl border border-hairline bg-sunken px-4 py-5">
          <Art color={c.color} />
        </div>
      )}
      <h3 className="flex items-center gap-2.5 text-lg font-extrabold">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} aria-hidden />
        {c.name}
        {c.beta && <span className="rounded-full bg-[#a3d35c] px-2 py-0.5 text-[10px] font-bold text-[#17220a]">New · Beta</span>}
      </h3>
      <dl className="mt-4 flex-1 space-y-3 text-sm">
        <div>
          <dt className="font-semibold text-soft">The problem</dt>
          <dd className="mt-0.5 text-muted">{c.problem}</dd>
        </div>
        <div>
          <dt className="font-semibold text-soft">What the AI does</dt>
          <dd className="mt-0.5 text-muted">{c.ai}</dd>
        </div>
        <div>
          <dt className="font-semibold text-soft">Built for you, it could be</dt>
          <dd className="mt-0.5 text-muted">{c.forYou}</dd>
        </div>
      </dl>
      <a href={c.href} className={`mt-5 inline-flex items-center gap-1.5 self-start rounded-md text-sm font-semibold text-amber hover:underline ${focus}`}>
        Try {c.name} live <ArrowRight className="h-4 w-4" aria-hidden />
      </a>
    </article>
  );
}

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="pb-20">
      <p className={eyebrow}>How it works</p>
      <h2 id="how-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
        Small first, then better together
      </h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {PROCESS.map((p, i) => (
          <li key={p.title} className="rounded-2xl border border-line bg-panel p-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber/15 font-mono text-sm font-bold text-amber">{i + 1}</span>
            <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
            <p className="mt-1.5 text-sm text-muted">{p.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PRINCIPLES.map((p) => (
          <div key={p.title} className="rounded-xl border border-hairline p-4">
            <p className="font-semibold">{p.title}</p>
            <p className="mt-1 text-sm text-muted">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Faqs({ faqs, heading = "Questions people ask", collapsible = false }: { faqs: { q: string; a: string }[]; heading?: string; collapsible?: boolean }) {
  if (collapsible) {
    return (
      <section aria-labelledby="faq-heading" className="pb-12 sm:pb-20">
        <p className={eyebrow}>FAQ</p>
        <h2 id="faq-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
          {heading}
        </h2>
        <div className="mt-6 divide-y divide-hairline rounded-2xl border border-line bg-panel">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group px-5 py-4">
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
                {q}
                <span className="shrink-0 font-mono text-amber transition group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="faq-heading" className="pb-20">
      <p className={eyebrow}>FAQ</p>
      <h2 id="faq-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
        {heading}
      </h2>
      <dl className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <dt className="font-semibold">{q}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ServicesSection({ heading = "Learn it, plan it, build it, keep it running" }: { heading?: string }) {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-8 pb-20">
      <p className={eyebrow}>Services</p>
      <h2 id="services-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
        {heading}
      </h2>
      <p className="mt-2 max-w-[60ch] text-muted">Start with a free 20-minute call, or the $950 Spreadsheet-to-Dashboard Sprint for your own AI dashboard in 5 business days. Everything after that is priced up front for what you actually need.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((sv) => (
          <article key={sv.name} className={`flex flex-col rounded-2xl border p-6 ${sv.featured ? "border-amber/40 bg-amber/[0.05] md:col-span-2 lg:col-span-4" : "border-line bg-panel"}`}>
            <h3 className="text-lg font-extrabold">{sv.name}</h3>
            <p className="mt-1.5 text-sm text-soft">{sv.tagline}</p>
            <ul className={`mt-4 flex-1 gap-2 text-sm text-muted ${sv.featured ? "grid sm:grid-cols-3" : "space-y-2"}`}>
              {sv.includes.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <QuoteButton interest={sv.interest} className={`inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-amber hover:underline ${focus}`} />
              {sv.href && (
                <Link href={sv.href} className={`rounded-md text-sm font-semibold text-soft hover:text-fg hover:underline ${focus}`}>
                  Learn more
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function IdeaSection({ defaultOrg, defaultInterest, page }: { defaultOrg?: OrgType; defaultInterest?: Interest; page: string }) {
  return (
    <section id="idea" aria-labelledby="idea-heading" className="scroll-mt-8 pb-24">
      <div className="grid gap-8 rounded-2xl border border-amber/30 bg-amber/[0.05] p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-amber">Get started</p>
          <h2 id="idea-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            Talk with Rafael: free 20-minute call
          </h2>
          <p className="mt-3 text-muted">Just your name and email is enough. We&apos;ll reply to find a time that works. No preparation needed, and no obligation. Any paid work after that is priced up front, so there are no surprises.</p>
          <ul className="mt-6 space-y-3 text-sm">
            {BOOKING_URL && (
              <li>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber underline-offset-2 hover:underline">
                  Pick a time on the calendar
                </a>
              </li>
            )}
            <li className="text-muted">
              Prefer email?{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-amber underline-offset-2 hover:underline">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
        <IdeaForm defaultOrg={defaultOrg} defaultInterest={defaultInterest} page={page} />
      </div>
    </section>
  );
}
