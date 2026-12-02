import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUTHOR } from "../../lib/author";
import { ogImage, pageMetadata, SITE_URL } from "../../lib/seo";
import { BuildFooter, BuildHeader, btnPrimary, btnSecondary, eyebrow } from "../build/parts";
import { JsonLd } from "../components/JsonLd";

const DESCRIPTION =
  "GrowDaily helps businesses and nonprofits use AI with confidence. It's run by Rafael, who has extensive experience leading complex data platform projects, including enterprise AI.";

export const metadata: Metadata = pageMetadata({
  title: "About GrowDaily · Rafael, AI Governance & Data Leader",
  description: DESCRIPTION,
  path: "/about",
  image: ogImage("About GrowDaily", "AI with confidence, people at the center"),
});

const PLAN = [
  { title: "A free 20-minute call", text: "Tell me how your team uses AI today, and I'll say honestly what needs attention." },
  { title: "See what's really in use", text: "We list every AI tool your people use and the information that goes into it." },
  { title: "Clear rules, a trained team", text: "A tailored AI policy, practical training and a briefing for your leaders. When you're ready to build, we do that too." },
];

const link = "font-semibold text-amber underline-offset-2 hover:underline";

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
      <main className="mx-auto max-w-3xl pb-20">
        <p className={`${eyebrow} pt-8`}>About</p>
        <Image
          src="/rafael-abreu.jpg"
          alt="Rafael Abreu, founder of GrowDaily"
          width={220}
          height={220}
          priority
          className="mt-5 h-40 w-40 rounded-2xl object-cover object-[center_35%]"
        />
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] sm:text-5xl">
          Hi, I&apos;m <span className="text-amber">Rafael</span>.
        </h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-soft">
          <p>
            I help businesses and nonprofits use AI with confidence: knowing which AI tools their people use, setting clear rules for them, and keeping a person responsible for the results.
          </p>
          <p>
            My background is in governance. I have extensive experience leading complex data platform projects, including enterprise AI: modernizing data platforms, moving AI from pilots into everyday use, and putting in place the governance that makes it safe to grow. I&apos;ve partnered with CEOs, CIOs and CTOs to take AI and data programs from strategy to production. I&apos;m also trained in Microsoft Enterprise AI Governance.
          </p>
          <p>
            Most recently, at a national clean energy company, I took enterprise AI agents from idea to production and grew delivery from one agile team to six. Before that, I led Databricks and AI modernization for large companies, including a healthcare client whose program grew from 1 to 14 agile teams.
          </p>
          <p>
            I started GrowDaily because the pressure to launch AI fast is real, and so are the consequences of launching without proper governance: private information exposed, confident wrong answers, and trust that&apos;s hard to win back. AI-powered scams, attacks and data breaches are rising too, and most organizations don&apos;t yet know which AI tools their people use or what information goes into them.
          </p>
          <p>
            Your AI is only as good as your data, and only as safe as the rules around it. I want to help you launch AI without regret. My approach is practical and plain-English: a list of what&apos;s really in use, a short policy people will actually follow, training on real work, and a one-page summary for your leaders.
          </p>
        </div>

        <section className="mt-12" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-2xl font-extrabold tracking-tight">
            How we&apos;ll work together
          </h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-3">
            {PLAN.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-line bg-panel p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber/15 font-mono text-sm font-bold text-amber">{i + 1}</span>
                <p className="mt-3 font-bold text-fg">{p.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">
            Want to start on your own? Try the{" "}
            <Link href="/apps/governwise" className={link}>
              free AI governance kit
            </Link>{" "}
            or read{" "}
            <Link href="/learn/what-is-ai-governance" className={link}>
              what AI governance is
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-amber/30 bg-amber/[0.05] p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight">Let&apos;s talk</h2>
          <p className="mt-2 max-w-[56ch] text-muted">
            Tell me how your team uses AI today and what you&apos;re hoping it could do. The first 20-minute call is free, or email{" "}
            <a href="mailto:hello@growdaily.ai" className={link}>
              hello@growdaily.ai
            </a>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/build#idea" className={btnPrimary}>
              Book a free 20-minute call <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/learn" className={btnSecondary}>
              Read the free guides
            </Link>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="explore-heading">
          <h2 id="explore-heading" className="text-lg font-bold">
            Explore GrowDaily
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-soft marker:text-amber">
            <li>
              <Link href="/build/spreadsheet-to-dashboard-sprint" className={link}>
                Spreadsheet-to-Dashboard Sprint
              </Link>
              : your own AI dashboard from the spreadsheets you already pull, in 5 business days, for $950 flat.
            </li>
            <li>
              <Link href="/build/ai-governance" className={link}>
                AI governance
              </Link>
              : find every AI tool your people use, set clear rules, train your team and brief your leaders.
            </li>
            <li>
              <Link href="/apps/governwise" className={link}>
                Free AI governance kit
              </Link>
              : list your team&apos;s AI tools in about 15 minutes and get each one rated, plus a draft AI policy and AI register.
            </li>
            <li>
              <Link href="/learn#governance" className={link}>
                Free AI governance guides
              </Link>
              : AI policies, AI registers, shadow AI, bias testing and board briefings, in plain English.
            </li>
            <li>
              <Link href="/build/ai-training" className={link}>
                AI training
              </Link>
              : hands-on sessions so your team knows what&apos;s safe to use and share.
            </li>
          </ul>
        </section>
      </main>
      <BuildFooter />
    </div>
  );
}
