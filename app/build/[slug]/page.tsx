import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { guideBySlug } from "../../../lib/learn";
import { faqSchema, ogImage, pageMetadata, SITE_URL } from "../../../lib/seo";
import type { OrgType } from "../../../lib/build/idea";
import { JsonLd } from "../../components/JsonLd";
import { AUDIENCES, audienceBySlug, caseByName, type AudienceSlug } from "../content";
import { BuildFooter, BuildHeader, btnPrimary, btnSecondary, CaseCard, eyebrow, Faqs, HowItWorks, IdeaSection, ServicesSection, START } from "../parts";

export const dynamicParams = false;

/** Free Learn guides worth reading before a call, per audience. */
const GUIDES: Record<AudienceSlug, string[]> = {
  churches: ["church-ai-policy-template", "what-is-ai-governance", "how-to-use-ai-to-grow-your-church"],
  businesses: ["what-is-ai-governance", "ai-policy-template", "ai-for-business"],
  nonprofits: ["what-is-ai-governance", "how-to-brief-your-board-on-ai", "ai-for-nonprofits"],
};

/** The guardrails that come with the work, in three steps. */
const GOV_STEPS = [
  { title: "Find every AI tool in use", text: "A no-blame survey and short conversations build your AI register, each tool rated with reasons." },
  { title: "Clear rules and a trained team", text: "A tailored AI policy, then a practical session so people know what's safe to use and share." },
  { title: "Brief your leaders", text: "A one-page summary of where you stand, the risks and next steps, with a date to review it." },
];

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = audienceBySlug((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.description, path: `/build/${a.slug}`, image: ogImage(a.h1, "Try our work live · Free first call") });
}

const ORG: Record<AudienceSlug, OrgType> = { churches: "Church or ministry", businesses: "Business", nonprofits: "Nonprofit" };

export default async function AudiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = audienceBySlug((await params).slug);
  if (!a) notFound();
  const path = `/build/${a.slug}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: a.h1,
    serviceType: "AI and agile delivery leadership",
    description: a.description,
    url: `${SITE_URL}${path}`,
    audience: { "@type": "Audience", audienceType: a.label },
    provider: { "@type": "Organization", name: "GrowDaily", url: SITE_URL },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AI services", item: `${SITE_URL}/build` },
      { "@type": "ListItem", position: 2, name: a.label, item: `${SITE_URL}${path}` },
    ],
  };

  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <JsonLd data={service} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqSchema(a.faqs)} />
      <BuildHeader />
      <main className="mx-auto max-w-6xl">
        <section className="pb-20 pt-10 lg:pt-16">
          <p className={eyebrow}>For {a.label.toLowerCase()}</p>
          <h1 className="mt-4 max-w-[22ch] text-5xl font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance] sm:text-6xl">{a.h1}</h1>
          <p className="mt-6 max-w-[56ch] text-lg text-soft">{a.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={START} className={btnPrimary}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href="#services" className={btnSecondary}>
              See how I work
            </a>
          </div>
        </section>

        <ServicesSection heading={`How I help ${a.label.toLowerCase()}`} />

        {a.feature && (
          <section aria-labelledby="feature-heading" className="pb-20">
            <Link href={a.feature.href} className="group flex flex-col gap-4 rounded-2xl border border-accent/40 bg-accent/[0.05] p-6 transition hover:border-accent/70 sm:flex-row sm:items-center sm:p-8">
              <div className="flex-1">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{a.feature.eyebrow}</p>
                <h2 id="feature-heading" className="mt-2 text-2xl font-extrabold tracking-tight">
                  {a.feature.title}
                </h2>
                <p className="mt-2 max-w-[62ch] text-muted">{a.feature.text}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-accent group-hover:underline">
                {a.feature.label} <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </section>
        )}

        <section aria-labelledby="ideas-heading" className="pb-20">
          <p className={eyebrow}>What we could build</p>
          <h2 id="ideas-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            Ideas for {a.label.toLowerCase()}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {a.ideas.map((i) => (
              <div key={i.title} className="rounded-2xl border border-line bg-panel p-6">
                <h3 className="text-lg font-bold">{i.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{i.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="scroll-mt-8 pb-20">
          <p className={eyebrow}>See it working</p>
          <h2 id="work-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            Try apps we&apos;ve already built
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {a.demos.map((name) => (
              <CaseCard key={name} c={caseByName(name)} />
            ))}
          </div>
        </section>

        <section aria-labelledby="gov-heading" className="pb-20">
          <p className={eyebrow}>Guardrails built in</p>
          <h2 id="gov-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            The few AI rules your team really needs
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {GOV_STEPS.map((x, i) => (
              <li key={x.title} className="rounded-2xl border border-line bg-panel p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-mono text-sm font-bold text-accent">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{x.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{x.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href="/build/ai-governance" className="inline-flex items-center gap-1.5 text-accent hover:underline">
              More about the AI governance service <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/apps/governwise" className="inline-flex items-center gap-1.5 text-accent hover:underline">
              Try the free AI governance kit <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <section aria-labelledby="guides-heading" className="pb-20">
          <p className={eyebrow}>Free guides</p>
          <h2 id="guides-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            Prefer to start on your own?
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {GUIDES[a.slug].map((slug) => {
              const g = guideBySlug(slug)!;
              return (
                <li key={slug}>
                  <Link href={`/learn/${slug}`} className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-line bg-panel p-5 transition hover:border-[#9fb0c2]">
                    <span className="font-bold">{g.title}</span>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <HowItWorks />
        <Faqs faqs={a.faqs} />
        <IdeaSection defaultOrg={ORG[a.slug]} page={path} />
      </main>
      <BuildFooter />
    </div>
  );
}
