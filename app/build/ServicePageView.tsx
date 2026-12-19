import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { faqSchema, ogImage, pageMetadata, SITE_URL } from "../../lib/seo";
import { JsonLd } from "../components/JsonLd";
import { GovScorecard } from "./GovScorecard";
import { CASES, SERVICE_PAGES, type ServicePage } from "./content";
import { BuildFooter, BuildHeader, btnPrimary, btnSecondary, CaseCard, eyebrow, Faqs, HowItWorks, IdeaSection, ServicesSection } from "./parts";

/** Concrete results, shown with the founder on the governance and sprint pages. */
const PROOF = [
  "At a national clean energy company, I took enterprise AI agents from idea to production and grew delivery from one agile team to six.",
  "I led Databricks and AI modernization for large companies, including a healthcare client whose program grew from 1 to 14 agile teams.",
];

export const servicePage = (slug: ServicePage["slug"]) => SERVICE_PAGES.find((p) => p.slug === slug)!;

export function serviceMetadata(p: ServicePage): Metadata {
  return pageMetadata({ title: p.title, description: p.description, path: `/build/${p.slug}`, image: ogImage(p.h1, "Businesses & nonprofits · Ask for a quote") });
}

/** The founder section's words: governance pages lead with shipped AI, the sprint with data work. */
const FOUNDER = {
  governance: {
    heading: "Governance from someone who has shipped AI, not just written policy",
    lead: "I've spent years taking data and AI products from idea to production for large organizations in healthcare, energy and entertainment, most recently launching enterprise AI agents and leading the change work that got people to actually use them.",
    close: "Before technology, I spent 14 years leading people through change in churches and nonprofits. So whether you run a business or a mission, I'll meet you where you are: practical guardrails, plain language, and a plan your team will follow.",
    quote: "A policy nobody follows protects no one. My job is to make doing AI right the easy path.",
    cta: "Ask about AI governance",
  },
  sprint: {
    heading: "Data work from someone who has done it at scale",
    lead: "I've been in technology leadership since 2003. For about six years I've led AI and cloud data platform work for large organizations in healthcare, energy and entertainment: building out Databricks platforms, taking AI from idea to production, and keeping private data protected along the way.",
    close: "I also spent 14 years as a pastor and nonprofit leader, so I know what it's like to run on a small team. You get the same care with your numbers, without the enterprise price or the six-month timeline.",
    quote: "Your numbers already hold the answers. My job is to get them out safely, in words your team can use.",
    cta: "Ask about the sprint",
  },
};

/** /build/ai-governance, /build/spreadsheet-to-dashboard-sprint, /build/ai-training and /build/ai-consulting. */
export function ServicePageView({ page: p }: { page: ServicePage }) {
  const path = `/build/${p.slug}`;
  const founder = p.slug === "spreadsheet-to-dashboard-sprint" ? FOUNDER.sprint : FOUNDER.governance;
  // The sprint page stays short on phones: its own plan replaces the generic steps, and the
  // portfolio and other services are one click away on /build.
  const focused = p.slug === "spreadsheet-to-dashboard-sprint";
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.label,
    serviceType: p.label,
    description: p.description,
    url: `${SITE_URL}${path}`,
    audience: { "@type": "Audience", audienceType: "Businesses and nonprofits" },
    provider: { "@type": "Organization", name: "GrowDaily", url: SITE_URL },
    ...(p.price ? { offers: { "@type": "Offer", price: p.price.pilot, priceCurrency: "USD", description: p.price.pilotLabel } } : {}),
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AI services", item: `${SITE_URL}/build` },
      { "@type": "ListItem", position: 2, name: p.label, item: `${SITE_URL}${path}` },
    ],
  };
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <JsonLd data={service} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqSchema(p.faqs)} />
      <BuildHeader />
      <main className="mx-auto max-w-6xl">
        <section className="pb-12 pt-4 sm:pb-20 sm:pt-10 lg:pt-16">
          <p className={eyebrow}>{p.label} · businesses &amp; nonprofits</p>
          <h1 className="mt-4 max-w-[22ch] text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance] sm:text-6xl">{p.h1}</h1>
          <p className="mt-4 max-w-[56ch] text-base text-soft sm:mt-6 sm:text-lg">{p.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#idea" className={btnPrimary}>
              {p.hero?.primary ?? "Ask for a quote"} <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={p.hero?.secondary.href ?? "#work"} className={btnSecondary}>
              {p.hero?.secondary.label ?? "See what we've built"}
            </a>
          </div>
          {p.hero?.note && <p className="mt-3 max-w-[56ch] text-sm text-muted">{p.hero.note}</p>}
        </section>

        {p.problem && (
          <section aria-labelledby="problem-heading" className="pb-12 sm:pb-20">
            <p className={eyebrow}>The problem</p>
            <h2 id="problem-heading" className="mt-2 max-w-[30ch] text-3xl font-extrabold tracking-tight [text-wrap:balance]">
              {p.problem.title}
            </h2>
            <div className="mt-4 max-w-[62ch] space-y-3 text-lg text-soft">
              {p.problem.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="what-heading" className="pb-12 sm:pb-20">
          <p className={eyebrow}>What&apos;s included</p>
          <h2 id="what-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            Practical from the first minute
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {p.sections.map((x) => (
              <div key={x.title} className="rounded-2xl border border-line bg-panel p-6">
                <h3 className="text-lg font-bold">{x.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{x.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            <strong className="text-soft">Great for:</strong> {p.forWho.join(" · ")}
          </p>
        </section>

        {p.plan && (
          <section aria-labelledby="plan-heading" className="pb-12 sm:pb-20">
            <p className={eyebrow}>How the week goes</p>
            <h2 id="plan-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
              Five days, about an hour of your time
            </h2>
            <details className="group mt-6">
              <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-[7px] border border-line bg-panel px-4 py-3 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">See the day-by-day plan</span>
                <span className="hidden group-open:inline">Hide the day-by-day plan</span>
              </summary>
            <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {p.plan.map((d) => (
                <li key={d.day} className="flex flex-col rounded-2xl border border-line bg-panel p-5">
                  <span className="font-mono text-sm text-accent">{d.day}</span>
                  <h3 className="mt-2 font-bold">{d.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-muted">{d.text}</p>
                  <p className="mt-3 border-t border-hairline pt-3 text-sm text-soft">
                    <strong className="font-semibold">You:</strong> {d.you}
                  </p>
                </li>
              ))}
            </ol>
            </details>
          </section>
        )}

        {p.dataCare && (
          <section aria-labelledby="data-heading" className="pb-12 sm:pb-20">
            <p className={eyebrow}>Your data</p>
            <h2 id="data-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
              Where your files go, and who sees them
            </h2>
            <dl className="mt-8 grid gap-4 md:grid-cols-2">
              {p.dataCare.map((x) => (
                <div key={x.title} className="rounded-2xl border border-line bg-panel p-6">
                  <dt className="text-lg font-bold">{x.title}</dt>
                  <dd className="mt-1.5 text-sm text-muted">{x.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {p.price && (
          <section aria-labelledby="price-heading" className="pb-12 sm:pb-20">
            <p className={eyebrow}>Pricing</p>
            <h2 id="price-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
              One clear price
            </h2>
            <div className="mt-8 grid gap-6 rounded-2xl border border-accent/30 bg-accent/[0.05] p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
              <div>
                <p className="text-sm font-semibold text-accent">{p.price.pilotLabel}</p>
                <p className="mt-2 flex items-baseline gap-3">
                  <span className="text-5xl font-extrabold tracking-tight">${p.price.pilot.toLocaleString("en-US")}</span>
                  {p.price.regular && (
                    <span className="text-lg text-muted">
                      <span className="sr-only">Regular price </span>
                      <s>${p.price.regular.toLocaleString("en-US")}</s>
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-muted">{p.price.note ?? "Per workshop, not per person."}</p>
                <a href="#idea" className={`${btnPrimary} mt-6`}>
                  {p.price.cta ?? "Claim a pilot spot"} <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
              <ul className="space-y-3 text-sm text-soft">
                {p.price.terms.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {p.slug === "ai-governance" && <GovScorecard />}

        {p.different && (
          <section aria-labelledby="diff-heading" className="pb-12 sm:pb-20">
            <p className={eyebrow}>Why GrowDaily</p>
            <h2 id="diff-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
              What makes our approach different
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {p.different.map((x) => (
                <div key={x.title} className="rounded-2xl border border-line bg-panel p-6">
                  <h3 className="text-lg font-bold">{x.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{x.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {p.slug === "ai-governance" && (
          <section aria-labelledby="start-heading" className="pb-12 sm:pb-20">
            <p className={eyebrow}>How we start</p>
            <h2 id="start-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
              Three steps before any policy gets written
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { title: "Find what you already have", text: "Most organizations already have pieces of governance in privacy, security or IT. We build on them instead of starting over." },
                { title: "Name a champion", text: "One senior leader who backs the work out loud. Without one, AI policies stay in draft forever." },
                { title: "Assign clear owners", text: "Who writes the policy, who builds the systems, and who keeps watching after launch." },
              ].map((x, i) => (
                <li key={x.title} className="rounded-2xl border border-line bg-panel p-6">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-bold">{x.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{x.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {(p.slug === "ai-governance" || p.slug === "spreadsheet-to-dashboard-sprint") && (
          <section aria-labelledby="founder-heading" className="pb-12 sm:pb-20">
            <div className="grid items-center gap-8 rounded-2xl border border-line bg-panel p-6 sm:p-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
              <Image
                src="/rafael-abreu-portrait.jpg"
                alt="Rafael Abreu, founder of GrowDaily"
                width={1000}
                height={1500}
                sizes="220px"
                className="aspect-[4/5] w-40 rounded-xl bg-raised object-cover object-[50%_22%] md:w-[220px]"
              />
              <div>
                <p className={eyebrow}>Who you&apos;ll work with</p>
                <h2 id="founder-heading" className="mt-2 max-w-[28ch] text-3xl font-extrabold tracking-tight [text-wrap:balance]">
                  {founder.heading}
                </h2>
                <p className="mt-4 max-w-[62ch] text-soft">{founder.lead}</p>
                <ul className="mt-4 max-w-[62ch] space-y-2 text-soft">
                  {PROOF.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 max-w-[62ch] text-soft">{founder.close}</p>
                <blockquote className="mt-6 border-l-2 border-accent pl-4 text-lg italic text-fg">{founder.quote}</blockquote>
                <p className="mt-6 font-bold">Rafael Abreu</p>
                <p className="text-sm text-muted">Founder, GrowDaily</p>
                <a href="#idea" className={`${btnPrimary} mt-6`}>
                  {founder.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </section>
        )}

        {!focused && (
          <section id="work" aria-labelledby="work-heading" className="scroll-mt-8 pb-12 sm:pb-20">
            <p className={eyebrow}>Our work</p>
            <h2 id="work-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
              We build with AI every day
            </h2>
            <p className="mt-2 max-w-[60ch] text-muted">Every app on GrowDaily is ours, so what we teach and recommend comes from real use. Try a few.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {CASES.slice(0, 3).map((c) => (
                <CaseCard key={c.name} c={c} />
              ))}
            </div>
          </section>
        )}

        {!focused && <ServicesSection heading="More ways to work together" />}
        {!focused && <HowItWorks />}
        <Faqs faqs={p.faqs} collapsible />
        <IdeaSection defaultInterest={p.interest} page={path} />
      </main>
      <BuildFooter />
    </div>
  );
}
