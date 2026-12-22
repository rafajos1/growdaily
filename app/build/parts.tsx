import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Check } from "lucide-react";
import type { Interest, OrgType } from "../../lib/build/idea";
import { AUDIENCES, PRINCIPLES, PROCESS, SERVICE_PAGES, SERVICES, type CaseStudy } from "./content";
import { BOOKING_URL, CONTACT_EMAIL } from "../../lib/build/contact";
import { RETAINERS, usd } from "../../lib/offers";
import { IdeaForm } from "./IdeaForm";
import { CafeArt, ChurchArt, DashArt, FindArt, HabitArt, MealArt, MoodArt, PilotArt, PlanArt, QuoteArt, RoomArt, SpendArt } from "../components/AppArt";
import { FixedScopeList, type ScopeItem } from "./ServicesUI";
import { LogoMark } from "../components/LogoMark";
import { MobileNav } from "../components/MobileNav";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
export const btnPrimary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[7px] bg-navy px-5 text-base font-semibold text-white transition hover:bg-navy-hover ${focus}`;
export const btnSecondary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[7px] border-[1.5px] border-navy px-5 text-base font-semibold text-navy transition hover:bg-[#e4ebf1] ${focus}`;
export const eyebrow = "text-sm font-semibold text-accent";

/** Where every "book a call" button goes: Ivy, the intake assistant. */
export const START = "/start";

/** Full-width bleed for a band inside a page that pads its sides. */
const bleed = "-mx-[max(16px,env(safe-area-inset-left))] px-[max(16px,env(safe-area-inset-left))]";

/** The site header: one row at every width. On a phone the links fold into a menu; on the home page they include the framework section. */
export function SiteHeader({ home = false }: { home?: boolean }) {
  const item = `rounded px-1 py-2 text-fg no-underline hover:text-accent ${focus}`;
  const links = [...(home ? [{ href: "#framework", label: "How I work" }] : []), { href: "/build", label: "Services" }, { href: "/learn", label: "Learn" }, { href: "/about", label: "About" }];
  return (
    <div className={`${home ? "px-[max(5vw,16px)]" : bleed} relative border-b border-line bg-[#f7f9fb]`}>
      <header className={`mx-auto flex items-center gap-x-2.5 py-3 sm:gap-x-6 sm:py-3.5 ${home ? "max-w-[1240px]" : "max-w-6xl"}`}>
        <Link href="/" className={`flex items-center gap-2 rounded text-xl font-bold tracking-tight text-fg sm:gap-2.5 sm:text-[23px] ${focus}`}>
          <LogoMark className="h-7 w-7 sm:h-[30px] sm:w-[30px]" />
          GrowDaily
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-x-6 text-[15px] font-medium sm:ml-auto sm:flex">
          {links.map((l) =>
            l.href.startsWith("#") ? (
              <a key={l.href} href={l.href} className={item}>
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={item}>
                {l.label}
              </Link>
            ),
          )}
        </nav>
        {/* Narrow phones get a shorter label, and the very narrowest find the button in the menu, so the row never wraps. */}
        <Link href={START} className={`ml-auto inline-flex min-h-11 items-center whitespace-nowrap rounded-[7px] bg-navy px-3.5 text-sm font-semibold text-white transition hover:bg-navy-hover max-[339px]:hidden sm:ml-0 sm:px-[18px] sm:text-[15px] ${focus}`}>
          <span className="max-[379px]:hidden">Book consultation</span>
          <span className="min-[380px]:hidden">Book a call</span>
        </Link>
        <div className="max-[339px]:ml-auto">
          <MobileNav items={links} cta={{ href: START, label: "Book consultation" }} />
        </div>
      </header>
    </div>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  const link = "text-muted hover:text-fg";
  return (
    <footer className={`mx-auto border-t border-line pb-24 pt-8 text-sm text-muted sm:pb-8 ${home ? "max-w-[1240px]" : "max-w-6xl"}`}>
      <nav aria-label="More from GrowDaily" className="flex flex-wrap gap-x-6 gap-y-2">
        <Link href="/build" className={link}>
          Services
        </Link>
        <Link href={START} className={link}>
          Book a free call
        </Link>
        {[...SERVICE_PAGES.filter((p) => p.slug !== "ai-governance"), ...SERVICE_PAGES.filter((p) => p.slug === "ai-governance")]
          .filter((p) => !(home && p.slug === "spreadsheet-to-dashboard-sprint"))
          .map((p) => (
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

/** The three steps as a stepper (a row on desktop, a timeline on a phone), then the principles as a row of pills. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="pb-14 sm:pb-20">
      <p className={eyebrow}>How it works</p>
      <h2 id="how-heading" className="mt-2 text-3xl font-bold">
        A call, a clear price, then delivery
      </h2>
      <ol className="mt-6 md:grid md:grid-cols-3 md:gap-6">
        {PROCESS.map((p, i) => (
          <li key={p.title} className="relative flex gap-4 pb-6 last:pb-0 md:block md:pb-0">
            {/* The line that joins one step to the next: down the side on a phone, across the top on desktop. */}
            {i < PROCESS.length - 1 && <span className="absolute left-[17px] top-9 h-full w-px bg-line md:left-9 md:top-[17px] md:h-px md:w-[calc(100%+1.5rem)]" aria-hidden />}
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
            <div className="md:mt-3">
              <h3 className="text-lg font-bold leading-snug">
                {i === 0 ? (
                  <Link href={START} className={`rounded text-accent underline underline-offset-4 hover:text-fg ${focus}`}>
                    {p.title}
                  </Link>
                ) : (
                  p.title
                )}
              </h3>
              <p className="mt-1 text-sm text-muted md:max-w-[34ch]">{p.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <ul aria-label="How I work with AI" className="mt-7 flex flex-wrap gap-2">
        {PRINCIPLES.map((p) => (
          <li key={p.title} title={p.text} className="rounded-full border border-line bg-panel px-3.5 py-1.5 text-sm font-semibold text-soft">
            {p.title}
          </li>
        ))}
      </ul>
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
            // Sharing a name makes the browser close the open answer when another opens.
            <details key={q} name="faq" className="group px-5 py-4">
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

/** The two offers, as on the home page. Every button books through Ivy. */
export function Retainers() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      {RETAINERS.map((r) => (
        <article key={r.id} className="flex flex-col gap-3 rounded-xl border border-line bg-panel p-5 sm:gap-3.5 sm:p-8">
          <h3 className="text-[26px] font-bold leading-[1.1]">{r.name}</h3>
          <p className="text-[15px] font-semibold text-accent">{r.terms}</p>
          <p className="text-soft">{r.text}</p>
          <p className="mt-auto pt-2 text-3xl font-extrabold">
            {r.from ? "From " : ""}
                    {usd(r.fromUsd)} <span className="text-[15px] font-normal text-muted">{r.unit}</span>
          </p>
          <Link href={START} className={btnPrimary}>
            Book consultation
          </Link>
        </article>
      ))}
    </div>
  );
}

/** The retainers, then fixed-scope work. `lead` is the short intro line; /build drops it to keep the offers near the top. */
export function ServicesSection({ heading = "Two ways to work together", lead = true }: { heading?: string; lead?: boolean }) {
  const items: ScopeItem[] = SERVICES.map(({ name, interest, price, priced, tagline, includes, href }) => ({ name, interest, price, priced, tagline, includes, href }));
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-8 pb-14 sm:pb-20">
      {lead && <p className={eyebrow}>Services</p>}
      <h2 id="services-heading" className={`text-3xl font-bold ${lead ? "mt-2" : ""}`}>
        {heading}
      </h2>
      {lead && <p className="mt-2 max-w-[60ch] text-soft">Start with a free 20-minute call. Retainers are month to month, and everything else is priced up front for what you actually need.</p>}
      <div className="mt-6">
        <Retainers />
      </div>
      <h3 className="mt-10 text-2xl font-bold">Fixed-scope work</h3>
      <p className="mt-1 max-w-[60ch] text-soft">Smaller pieces with a clear start and finish.</p>
      <div className="mt-5">
        <FixedScopeList items={items} />
      </div>
    </section>
  );
}

/** Rafael's record in one compact strip, shown right under the hero on /build. */
export function TrackRecord() {
  const facts = [
    { big: "25+ years", small: "of technology experience" },
    { big: "1 to 14 agile pods", small: "Healthcare Databricks modernization" },
    { big: "1 to 6 delivery pods", small: "Clean energy" },
    { big: "Enterprise AI agents", small: "Taken from pilot to production" },
  ];
  return (
    <section aria-label="Rafael's track record" className="mb-12 rounded-xl bg-navy px-5 py-5 text-[#e6edf3] sm:mb-16 sm:px-8 sm:py-6">
      <ul className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
        {facts.map((f) => (
          <li key={f.big}>
            <p className="text-base font-bold leading-tight text-teal-bright sm:text-lg">{f.big}</p>
            <p className="mt-1 text-[13px] leading-snug text-navy-soft sm:text-sm">{f.small}</p>
          </li>
        ))}
      </ul>
      <Link href="/about" className="mt-4 inline-block rounded text-sm font-semibold text-teal-bright underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-bright">
        More about Rafael
      </Link>
    </section>
  );
}

/** The close of every service page: the call is the main action, with the calendar when there is one; the written form is the second choice. */
export function IdeaSection({ defaultOrg, defaultInterest, page }: { defaultOrg?: OrgType; defaultInterest?: Interest; page: string }) {
  const link = "font-semibold text-accent underline underline-offset-2 hover:text-fg";
  return (
    <section id="idea" aria-labelledby="idea-heading" className="scroll-mt-8 pb-20">
      <div className="grid gap-6 rounded-xl border border-line bg-panel p-5 sm:p-8 lg:grid-cols-[1fr_1.5fr] lg:gap-10">
        <div>
          <h2 id="idea-heading" className="text-3xl font-bold">
            Tell me what&apos;s stuck
          </h2>
          <p className="mt-2 text-soft">The quickest way to find out if I can help is a free 20-minute call. No pitch deck, no pressure.</p>
          <Link href={START} className={`${btnPrimary} mt-5 w-full sm:w-auto`}>
            Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm lg:flex-col">
            {BOOKING_URL && (
              <li>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  Pick a time on my calendar
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold">Or ask for a quote in writing</h3>
          <p className="mb-4 mt-1 text-sm text-muted">I&apos;ll reply by email. Paid work is priced up front.</p>
          <IdeaForm defaultOrg={defaultOrg} defaultInterest={defaultInterest} page={page} />
        </div>
      </div>
    </section>
  );
}
