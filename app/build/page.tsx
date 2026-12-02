import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { faqSchema, ogImage, pageMetadata, SITE_URL } from "../../lib/seo";
import { JsonLd } from "../components/JsonLd";
import { AUDIENCES, BUILD_FAQS, CASES, SERVICES } from "./content";
import { BuildFooter, BuildHeader, btnPrimary, btnSecondary, CaseCard, eyebrow, Faqs, HowItWorks, IdeaSection, ServicesSection } from "./parts";

const DESCRIPTION = "AI governance for businesses and nonprofits: find the AI tools in use, set clear rules and train your team, then put AI to work with workshops and guided builds.";

export const metadata: Metadata = pageMetadata({
  title: "AI Governance, Training & AI Apps · GrowDaily",
  description: DESCRIPTION,
  path: "/build",
  image: ogImage("Get answers from your numbers. Keep your data safe.", "Answers from your data · AI governance · Workshops · Custom apps"),
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "GrowDaily",
  url: `${SITE_URL}/build`,
  description: DESCRIPTION,
  serviceType: ["AI governance", "Guided AI app building", "AI training", "AI consulting", "AI app development", "AI app maintenance"],
  knowsAbout: ["AI governance", "AI policy", "Shadow AI", "AI training for teams", "AI consulting", "AI app development", "AI chatbots for websites", "AI tools for nonprofits", "Custom web apps"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: SERVICES.map((sv) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: sv.name, description: sv.tagline, ...(sv.href ? { url: `${SITE_URL}${sv.href}` } : {}) } })),
  },
};

export default function BuildPage() {
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(BUILD_FAQS)} />
      <BuildHeader />
      <main className="mx-auto max-w-6xl">
        <section className="pb-20 pt-10 lg:pt-16">
          <p className={eyebrow}>Answers from your data · AI governance · workshops · custom apps</p>
          <h1 className="mt-4 max-w-[20ch] text-5xl font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance] sm:text-6xl">
            Get answers from your numbers. <span className="text-amber">Keep your data safe.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg text-soft">
            We help businesses and nonprofits get plain-English answers from the spreadsheets and reports they already have, with simple guardrails: what stays in house, which tools are approved and when a person checks the answer. Then we help you put AI to work: hands-on workshops, guided builds or apps built for you. Every app on GrowDaily was built this way.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#idea" className={btnPrimary}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#work" className={btnSecondary}>
              See our work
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
              <Link key={a.slug} href={`/build/${a.slug}`} className="group rounded-2xl border border-line bg-panel p-6 transition hover:border-[#35507a]">
                <h3 className="text-lg font-bold">{a.label}</h3>
                <p className="mt-1.5 text-sm text-muted">{a.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber group-hover:underline">
                  AI governance for {a.label.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="scroll-mt-8 pb-20">
          <p className={eyebrow}>Our work</p>
          <h2 id="work-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            AI apps you can try right now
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
              Extensive experience leading complex data platform projects, including enterprise AI, and training in Microsoft Enterprise AI Governance. Now helping businesses and nonprofits of every size use AI with confidence.
            </p>
            <Link href="/about" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber hover:underline">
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
