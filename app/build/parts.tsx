import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Check } from "lucide-react";
import type { Interest, OrgType } from "../../lib/build/idea";
import { AUDIENCES, PRINCIPLES, PROCESS, SERVICE_PAGES, SERVICES, type CaseStudy } from "./content";
import { BOOKING_URL, CONTACT_EMAIL } from "../../lib/build/contact";
import { RETAINERS, usd } from "../../lib/offers";
import { IdeaForm } from "./IdeaForm";
import { CafeArt, ChurchArt, DashArt, FindArt, HabitArt, MealArt, MoodArt, PilotArt, PlanArt, QuoteArt, RoomArt, SpendArt } from "../components/AppArt";
import { QuoteButton } from "./QuoteButton";
import { LogoMark } from "../components/LogoMark";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
export const btnPrimary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[7px] bg-navy px-5 text-base font-semibold text-white transition hover:bg-navy-hover ${focus}`;
export const btnSecondary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[7px] border-[1.5px] border-navy px-5 text-base font-semibold text-navy transition hover:bg-[#e4ebf1] ${focus}`;
export const eyebrow = "text-sm font-semibold text-accent";

/** Where every "book a call" button goes: Ivy, the intake assistant. */
export const START = "/start";

/** Full-width bleed for a band inside a page that pads its sides. */
const bleed = "-mx-[max(16px,env(safe-area-inset-left))] px-[max(16px,env(safe-area-inset-left))]";

/** The site header. On the home page it also links to the framework section. */
export function SiteHeader({ home = false }: { home?: boolean }) {
  const item = `rounded px-1 py-2 text-fg no-underline hover:text-accent ${focus}`;
  return (
    <div className={`${home ? "px-[max(5vw,16px)]" : bleed} border-b border-line bg-[#f7f9fb]`}>
      <header className={`mx-auto flex flex-wrap items-center gap-x-6 gap-y-1 py-3.5 ${home ? "max-w-[1240px]" : "max-w-6xl"}`}>
        <Link href="/" className={`flex items-center gap-2.5 rounded text-[23px] font-bold tracking-tight text-fg ${focus}`}>
          <LogoMark className="h-[30px] w-[30px]" />
          GrowDaily
        </Link>
        {/* On a phone the button sits beside the logo and the links wrap to a second row. */}
        <nav aria-label="Main" className="order-3 flex w-full flex-wrap items-center gap-x-5 text-[15px] font-medium sm:order-none sm:ml-auto sm:w-auto sm:gap-x-6">
          {home && (
            <a href="#framework" className={item}>
              Framework
            </a>
          )}
          <Link href="/build" className={item}>
            Services
          </Link>
          <Link href="/learn" className={item}>
            Learn
          </Link>
          <Link href="/about" className={item}>
            About
          </Link>
        </nav>
        <Link href={START} className={`order-2 ml-auto inline-flex min-h-11 items-center rounded-[7px] bg-navy px-[18px] text-[15px] font-semibold text-white transition hover:bg-navy-hover sm:order-none sm:ml-0 ${focus}`}>
          Book consultation
        </Link>
      </header>
    </div>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  const link = "text-muted hover:text-fg";
  return (
    <footer className={`mx-auto border-t border-line py-8 text-sm text-muted ${home ? "max-w-[1240px]" : "max-w-6xl"}`}>
      <nav aria-label="More from GrowDaily" className="flex flex-wrap gap-x-6 gap-y-2">
        <Link href="/build" className={link}>
          Services
        </Link>
        <Link href={START} className={link}>
          Book a free call
        </Link>
        {[...SERVICE_PAGES.filter((p) => p.slug !== "ai-governance"), ...SERVICE_PAGES.filter((p) => p.slug === "ai-governance")].map((p) => (
          <Link key={p.slug} href={`/build/${p.slug}`} className={link}>
            {p.label}
          </Link>
        ))}
        {AUDIENCES.map((a) => (
          <Link key={a.slug} href={`/build/${a.slug}`} className={link}>
            For {a.label.toLowerCase()}
          </Link>
        ))}
        <Link href="/build#work" className={link}>
          Free apps we&apos;ve built
        </Link>
        <Link href="/learn" className={link}>
          Free guides
        </Link>
        <Link href="/apps/governwise" className={link}>
          Free AI governance kit
        </Link>
        <Link href="/learn/ai-policy-template" className={link}>
          AI policy template
        </Link>
        <Link href="/about" className={link}>
          About
        </Link>
        <Link href="/privacy" className={link}>
          Privacy
        </Link>
      </nav>
      <div className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2">
        <span>© {new Date().getFullYear()} GrowDaily · Colorado Springs, Colorado</span>
        <a href={`mailto:${CONTACT_EMAIL}`} className={`${link} underline underline-offset-2`}>
          {CONTACT_EMAIL}
        </a>
      </div>
    </footer>
  );
}

/** The inner pages' header and footer are the site's. */
export const BuildHeader = () => <SiteHeader />;
export const BuildFooter = () => <SiteFooter />;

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
        {c.beta && <span className="rounded-full bg-teal-tint px-2 py-0.5 text-[10px] font-bold text-accent">New · Beta</span>}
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
      <a href={c.href} className={`mt-5 inline-flex items-center gap-1.5 self-start rounded-md text-sm font-semibold text-accent hover:underline ${focus}`}>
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
        A call, a clear price, then delivery
      </h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {PROCESS.map((p, i) => (
          <li key={p.title} className="rounded-2xl border border-line bg-panel p-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-mono text-sm font-bold text-accent">{i + 1}</span>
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
                <span className="shrink-0 font-mono text-accent transition group-open:rotate-45" aria-hidden>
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

/** The two retainers, as on the home page. Every button books through Ivy. */
export function Retainers() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {RETAINERS.map((r) => (
        <article key={r.id} className="flex flex-col gap-3.5 rounded-xl border border-line bg-panel p-6 sm:p-8">
          <h3 className="text-[26px] font-bold leading-[1.1]">{r.name}</h3>
          <p className="text-[15px] font-semibold text-accent">{r.terms}</p>
          <p className="text-soft">{r.text}</p>
          <p className="mt-auto pt-2 text-3xl font-extrabold">
            From {usd(r.fromUsd)} <span className="text-[15px] font-normal text-muted">{r.unit}</span>
          </p>
          <Link href={START} className={btnPrimary}>
            Book consultation
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ServicesSection({ heading = "Two ways to work together" }: { heading?: string }) {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-8 pb-20">
      <p className={eyebrow}>Services</p>
      <h2 id="services-heading" className="mt-2 text-3xl font-bold">
        {heading}
      </h2>
      <p className="mt-2 max-w-[60ch] text-soft">Start with a free 20-minute call. Retainers are month to month, and everything else is priced up front for what you actually need.</p>
      <div className="mt-8">
        <Retainers />
      </div>
      <h3 className="mt-12 text-2xl font-bold">Fixed-scope work</h3>
      <p className="mt-2 max-w-[60ch] text-soft">Smaller pieces with a clear start and finish, when you don&apos;t need a delivery lead.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((sv) => (
          <article key={sv.name} className="flex flex-col rounded-xl border border-line bg-panel p-6">
            <h4 className="text-lg font-bold">{sv.name}</h4>
            <p className="mt-1.5 text-sm text-soft">{sv.tagline}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-muted">
              {sv.includes.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <QuoteButton interest={sv.interest} className={`inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-accent hover:underline ${focus}`} />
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
      <div className="grid gap-8 rounded-xl border border-line bg-panel p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className={eyebrow}>Get started</p>
          <h2 id="idea-heading" className="mt-2 text-3xl font-bold">
            Ask for a quote
          </h2>
          <p className="mt-3 text-soft">Tell me what you need and I&apos;ll reply by email. Just your name and email is enough, and there&apos;s no obligation. Paid work is priced up front, so there are no surprises.</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="text-muted">
              Rather talk it through?{" "}
              <Link href={START} className="font-semibold text-accent underline underline-offset-2 hover:text-fg">
                Book a free 20-minute call
              </Link>
            </li>
            {BOOKING_URL && (
              <li>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-2 hover:text-fg">
                  Pick a time on the calendar
                </a>
              </li>
            )}
            <li className="text-muted">
              Prefer email?{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-accent underline underline-offset-2 hover:text-fg">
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
