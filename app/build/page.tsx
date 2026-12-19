import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { faqSchema, ogImage, pageMetadata, SITE_URL } from "../../lib/seo";
import { RETAINERS } from "../../lib/offers";
import { JsonLd } from "../components/JsonLd";
import { AUDIENCES, BUILD_FAQS, caseByName, CASES, SERVICES, SHOWCASE } from "./content";
import { BuildFooter, BuildHeader, btnPrimary, eyebrow, Faqs, HowItWorks, IdeaSection, ServicesSection, START, TrackRecord } from "./parts";
import { AudienceShowcase, type AppItem, type AudienceTab } from "./ServicesUI";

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
  const app = (name: string, note?: string): AppItem => {
    const c = caseByName(name);
    return { name: c.name, href: c.href, short: c.short, beta: c.beta, note };
  };
  const tabs: AudienceTab[] = AUDIENCES.map((a) => ({ slug: a.slug, label: a.label, pitch: a.short, apps: SHOWCASE[a.slug].map((x) => app(x.name, x.note)) }));
  const allApps = CASES.map((c) => app(c.name));

  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(BUILD_FAQS)} />
      <BuildHeader />
      <main className="mx-auto max-w-6xl">
        <section className="pb-8 pt-8 sm:pb-10 lg:pt-14">
          <p className={eyebrow}>Services</p>
          <h1 className="mt-3 max-w-[18ch] text-[40px] font-extrabold leading-[1.06] [text-wrap:balance] sm:text-6xl">Senior delivery leadership, part time.</h1>
          <p className="mt-4 max-w-[56ch] text-lg text-soft sm:mt-6">
            I join your team as its fractional AI and agile delivery lead: a steady sprint and roadmap rhythm, one owner for each piece, engineers and vendors unblocked, and the few AI guardrails you really need. Month to month, or for one launch.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
            <Link href={START} className={btnPrimary}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href="#services" className="inline-flex min-h-11 items-center rounded font-semibold text-soft underline underline-offset-4 hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              See how I work
            </a>
          </div>
        </section>

        <TrackRecord />

        <ServicesSection lead={false} />

        <section id="work" aria-labelledby="work-heading" className="scroll-mt-8 pb-14 sm:pb-20">
          <p className={eyebrow}>Who I help</p>
          <h2 id="work-heading" className="mt-2 text-3xl font-bold">
            Live apps you can try, by who you are
          </h2>
          <div className="mt-5">
            <AudienceShowcase tabs={tabs} all={allApps} />
          </div>
          <p className="mt-6 rounded-xl border border-line bg-panel p-4 text-soft sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-5">
            <span className="block font-semibold text-fg">Want something like these for your team?</span>
            <Link href={START} className={`${btnPrimary} mt-3 w-full sm:mt-0 sm:w-auto`}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </p>
        </section>

        <HowItWorks />
        <Faqs faqs={BUILD_FAQS} collapsible />
        <IdeaSection page="/build" />
      </main>
      <BuildFooter />
    </div>
  );
}
