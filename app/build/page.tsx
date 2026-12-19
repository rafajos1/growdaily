import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { faqSchema, ogImage, pageMetadata, SITE_URL } from "../../lib/seo";
import { RETAINERS } from "../../lib/offers";
import { JsonLd } from "../components/JsonLd";
import { AUDIENCES, BUILD_FAQS, CASES, SERVICES } from "./content";
import { BuildFooter, BuildHeader, btnPrimary, btnSecondary, CaseCard, eyebrow, Faqs, HowItWorks, IdeaSection, ServicesSection, START } from "./parts";

const DESCRIPTION = "Fractional AI and agile delivery leadership: a senior delivery lead on a monthly retainer, or an interim lead to get one stalled AI or software launch shipped. Plus fixed-scope sprints, workshops and builds.";

export const metadata: Metadata = pageMetadata({
  title: "Services: Fractional AI & Agile Delivery Leadership · GrowDaily",
  description: DESCRIPTION,
  path: "/build",
  image: ogImage("Senior delivery leadership, part time.", "Fractional delivery lead · Interim launch lead · Fixed-scope work"),
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "GrowDaily",
  url: `${SITE_URL}/build`,
  description: DESCRIPTION,
  serviceType: ["Fractional delivery leadership", "Interim program leadership", "Agile coaching", "AI delivery", "AI training", "AI consulting", "AI app development", "AI governance"],
  knowsAbout: ["Agile delivery", "Scaled Agile Framework (SAFe)", "AI pilots to production", "AI agents", "Program management", "AI training for teams", "AI consulting", "AI app development", "AI governance"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      ...RETAINERS.map((r) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: r.name, description: r.text } })),
      ...SERVICES.map((sv) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: sv.name, description: sv.tagline, ...(sv.href ? { url: `${SITE_URL}${sv.href}` } : {}) } })),
    ],
  },
};

export default function BuildPage() {
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(BUILD_FAQS)} />
      <BuildHeader />
      <main className="mx-auto max-w-6xl">
        <section className="pb-16 pt-10 lg:pt-16">
          <p className={eyebrow}>Services</p>
          <h1 className="mt-3 max-w-[18ch] text-5xl font-extrabold leading-[1.06] [text-wrap:balance] sm:text-6xl">Senior delivery leadership, part time.</h1>
          <p className="mt-6 max-w-[56ch] text-lg text-soft">
            I join your team as its fractional AI and agile delivery lead: a steady sprint and roadmap rhythm, one owner for each piece, engineers and vendors unblocked, and the few AI guardrails you really need. Month to month, or for one launch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={START} className={btnPrimary}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href="#services" className={btnSecondary}>
              See how I work
            </a>
          </div>
        </section>

        <ServicesSection />

        <section aria-labelledby="who-heading" className="pb-20">
          <p className={eyebrow}>Who we help</p>
          <h2 id="who-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            Businesses, nonprofits and churches of any size
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {AUDIENCES.map((a) => (
              <Link key={a.slug} href={`/build/${a.slug}`} className="group rounded-2xl border border-line bg-panel p-6 transition hover:border-[#9fb0c2]">
                <h3 className="text-lg font-bold">{a.label}</h3>
                <p className="mt-1.5 text-sm text-muted">{a.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:underline">
                  How I help {a.label.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="scroll-mt-8 pb-20">
          <p className={eyebrow}>Our work</p>
          <h2 id="work-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            AI apps I&apos;ve shipped that you can try right now
          </h2>
          <p className="mt-2 max-w-[60ch] text-muted">Each one does one job well, works on any phone, and is free to use. Here&apos;s the problem each solves, and what the same idea could do for you.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CASES.map((c) => (
              <CaseCard key={c.name} c={c} />
            ))}
          </div>
        </section>

        <section aria-labelledby="me-heading" className="pb-20">
          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <p className={eyebrow}>Who you&apos;ll work with</p>
            <h2 id="me-heading" className="mt-2 text-2xl font-extrabold tracking-tight">
              Rafael, founder of GrowDaily
            </h2>
            <p className="mt-2 max-w-[62ch] text-muted">
              A director who has run multi-million-dollar programs: 1 to 14 agile pods on a major healthcare system&apos;s Databricks modernization, 1 to 6 delivery pods at a leading clean energy company, and enterprise AI agents taken from pilot to production.
            </p>
            <Link href="/about" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
              More about me <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <HowItWorks />
        <Faqs faqs={BUILD_FAQS} />
        <IdeaSection page="/build" />
      </main>
      <BuildFooter />
    </div>
  );
}
