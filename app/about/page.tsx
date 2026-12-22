import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUTHOR } from "../../lib/author";
import { ogImage, pageMetadata, SITE_URL } from "../../lib/seo";
import { BuildFooter, BuildHeader, btnPrimary, btnSecondary, eyebrow, START } from "../build/parts";
import { JsonLd } from "../components/JsonLd";

const DESCRIPTION =
  "GrowDaily is Rafael Abreu, a fractional AI and agile delivery leader. He has scaled agile from 1 to 14 pods and taken enterprise AI agents from pilot to production.";

export const metadata: Metadata = pageMetadata({
  title: "About GrowDaily · Rafael Abreu, Fractional AI & Agile Delivery Lead",
  description: DESCRIPTION,
  path: "/about",
  image: ogImage("About GrowDaily", "I've done this at scale. Now I do it for you."),
});

const PROOF = [
  { stat: "1 to 14", text: "Agile pods scaled on a major healthcare system's data mesh and Databricks modernization at Blueprint Technologies." },
  { stat: "1 to 6", text: "Delivery pods grown as Director of Technical Delivery at a leading clean energy company." },
  { stat: "4 to ~30", text: "Users of Optimus, the Azure DevOps agile agent on MCP that I built." },
];

const PLAN = [
  { title: "A free 20-minute call", text: "A few quick questions with Ivy, my intake assistant, then we talk. Tell me what's stuck and you'll know quickly if I can help." },
  { title: "Choose how I plug in", text: "A two-week Pilot Rescue for one stalled initiative, or a fractional delivery lead on a monthly retainer." },
  { title: "Ship it, then hand it back", text: "A steady sprint rhythm, one owner for each piece and a one-page status every Friday, until your team runs it themselves." },
];

const link = "font-semibold text-accent underline underline-offset-2 hover:text-fg";

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About GrowDaily",
    description: DESCRIPTION,
    url: `${SITE_URL}/about`,
    mainEntity: { "@type": "Organization", name: "GrowDaily", url: SITE_URL, founder: AUTHOR.schema },
  };

  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <JsonLd data={schema} />
      <BuildHeader />
      <main className="mx-auto max-w-6xl pb-20">
        <section className="grid items-start gap-8 pt-10 md:grid-cols-[300px_minmax(0,1fr)] md:gap-12 lg:pt-16">
          <Image
            src="/rafael-abreu-portrait.jpg"
            alt="Rafael Abreu, founder of GrowDaily"
            width={1000}
            height={1500}
            sizes="300px"
            priority
            className="aspect-[4/5] w-full max-w-[300px] rounded-xl bg-raised object-cover object-[50%_22%]"
          />
          <div>
            <p className={eyebrow}>About</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] [text-wrap:balance] sm:text-5xl">I&apos;ve done this at scale. Now I do it for you.</h1>
            <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-soft">
              <p>
                I&apos;m Rafael Abreu. I help teams get AI and software work shipped. I come in part time as your senior delivery lead: I run the sprint and roadmap rhythm, give every piece of work one owner, and send you a one-page status every Friday.
              </p>
              <p>
                I&apos;ve been a technology leader since 2000, and for about six years I&apos;ve led AI and cloud data platform work for large organizations. At Blueprint Technologies I led a major healthcare system&apos;s data mesh and Databricks modernization as it grew from 1 to 14 agile pods. Most recently, as Director of Technical Delivery at a leading clean energy company, I grew delivery from one pod to six and took enterprise AI agents from pilot to production.
              </p>
              <p>
                One of those agents is Optimus, an Azure DevOps agile agent on MCP that I built. It grew from 4 users to about 30.
              </p>
              <p>
                I&apos;ve worked with CEOs, CTOs and CIOs on multi-million-dollar programs. I&apos;m SAFe 6 certified (Enterprise Leadership) and trained on Microsoft 365 Copilot, Claude, Databricks GenAI and Microsoft Enterprise AI Governance. I&apos;m bilingual in English and Spanish.
              </p>
            </div>
          </div>
        </section>

        <section aria-label="Results" className="mt-12 rounded-xl bg-navy p-6 text-[#e6edf3] sm:p-10">
          <div className="grid gap-7 sm:grid-cols-3">
            {PROOF.map((p) => (
              <div key={p.stat}>
                <p className="text-[42px] font-extrabold leading-none text-teal-bright">{p.stat}</p>
                <p className="mt-2.5 text-base text-navy-soft">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 max-w-3xl" aria-labelledby="why-heading">
          <h2 id="why-heading" className="text-3xl font-bold">
            Why I started GrowDaily
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-soft">
            <p>
              The pressure to launch AI fast is real. But most launches don&apos;t stall on the technology. They stall because nobody owns getting it shipped: the date keeps moving, scope grows every week, and the pilot that worked in the demo never reaches real users.
            </p>
            <p>
              That&apos;s the part I fix. Guardrails still matter, so I agree with you on the few your AI really needs, in plain English, instead of a 40-page policy.
            </p>
            <p>
              I also spent 14 years as a pastor and nonprofit leader, so I know what it&apos;s like to lead people through change on a small team. Whether you run a business or a mission, I&apos;ll meet you where you are.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-3xl font-bold">
            How we&apos;ll work together
          </h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {PLAN.map((p, i) => (
              <li key={p.title} className="rounded-xl border border-line bg-panel p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-raised text-sm font-bold text-fg">{i + 1}</span>
                <p className="mt-3 text-lg font-semibold text-fg">{p.title}</p>
                <p className="mt-1.5 text-base text-soft">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 rounded-xl border border-line bg-panel p-6 sm:p-10">
          <h2 className="text-3xl font-bold">Tell me what&apos;s stuck</h2>
          <p className="mt-2 max-w-[56ch] text-soft">
            You&apos;ll know quickly if I can help. The first 20-minute call is free, or email{" "}
            <a href="mailto:hello@growdaily.ai" className={link}>
              hello@growdaily.ai
            </a>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={START} className={btnPrimary}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/build" className={btnSecondary}>
              See services
            </Link>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="explore-heading">
          <h2 id="explore-heading" className="text-xl font-bold">
            Explore GrowDaily
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-soft marker:text-accent">
            <li>
              <Link href="/build" className={link}>
                Services
              </Link>
              : a two-week Pilot Rescue for one stalled initiative, or a fractional delivery lead on a monthly retainer.
            </li>
            <li>
              <Link href="/learn#delivery" className={link}>
                AI projects and delivery guides
              </Link>
              : why pilots fail, exit criteria and getting AI from pilot to production, in plain English.
            </li>
            <li>
              <Link href="/build/spreadsheet-to-dashboard-sprint" className={link}>
                Spreadsheet-to-Dashboard Sprint
              </Link>
              : your own AI dashboard from the spreadsheets you already pull, in 5 business days, for $950 flat.
            </li>
            <li>
              <Link href="/build/ai-training" className={link}>
                AI training
              </Link>
              : hands-on sessions so your team knows what&apos;s safe to use and share.
            </li>
            <li>
              <Link href="/build/ai-governance" className={link}>
                AI governance
              </Link>
              : find every AI tool your people use, set clear rules, train your team and brief your leaders.
            </li>
          </ul>
        </section>
      </main>
      <BuildFooter />
    </div>
  );
}
