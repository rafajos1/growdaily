import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { GUIDE_MD, GUIDE_UPDATED } from "../../lib/guide/content";
import { parseGuide } from "../../lib/guide/markdown";
import { GUIDE_PAGE, GUIDE_TITLE } from "../../lib/guide/signup";
import { faqSchema, ogImage, pageMetadata, SITE_NAME, SITE_URL } from "../../lib/seo";
import { BuildFooter, BuildHeader, eyebrow, Faqs } from "../build/parts";
import { JsonLd } from "../components/JsonLd";
import { GuideBody } from "./GuideBody";
import { GuideSignup } from "./GuideSignup";

const TITLE = "Free AI Policy Starter Guide: Write Your First AI Policy in an Afternoon";
const DESCRIPTION =
  "A free, step-by-step guide to writing your first AI use policy: list the AI tools your team uses, sort tools and data into green, yellow and red, fill in a one-page policy template, and roll it out so people follow it.";

export const metadata: Metadata = pageMetadata({
  title: `${TITLE} · GrowDaily`,
  description: DESCRIPTION,
  path: GUIDE_PAGE,
  image: ogImage("Free AI policy starter guide", "Write your first AI policy in an afternoon"),
});

const INSIDE = [
  { title: "Find the AI you already use", text: "A no-blame question for your team and a simple AI register to record every tool, including AI built into software you already pay for." },
  { title: "Sort your tools and your information", text: "Green, yellow and red tools, plus a five-row table of what information can and can't go into AI." },
  { title: "Fill in a one-page AI policy", text: "An eight-part template in plain English: approved tools, what never goes in, human review, honesty about AI and what to do when something goes wrong." },
  { title: "Roll it out so people follow it", text: "A five-step rollout and a two-minute pulse check that shows where your team is stuck." },
];

const FAQS = [
  { q: "Who is this guide for?", a: "Businesses and nonprofits of any size, and teams inside bigger organizations that need their own starting point. You don't need a lawyer, an IT department or a big budget to use it." },
  { q: "How long does it take?", a: "Most teams can draft their first policy in an afternoon. Rolling it out takes a 30-minute walkthrough and a few reminders over the following weeks." },
  { q: "What's the difference between an AI policy and an AI register?", a: "The register is your list of every AI tool in use, who uses it and what information goes in. The policy is the one page of rules that tells people which tools they can use and how. You need the register first, so your rules fit the tools you actually have." },
  { q: "Is this legal advice?", a: "No. It's practical, general guidance to help you get started. If you work in a regulated field, such as health care, finance, education or child care, check your policy with a qualified advisor." },
  { q: "Is it really free?", a: "Yes. Enter your name, email and organization and you'll get the full guide straight away, plus a copy by email." },
];

export default function Page() {
  // The opening section is public, so readers and search engines see what the guide is about.
  const preview = parseGuide(GUIDE_MD.split("\n## Step 1")[0]);
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DigitalDocument",
          name: GUIDE_TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}${GUIDE_PAGE}`,
          dateModified: GUIDE_UPDATED,
          inLanguage: "en-US",
          isAccessibleForFree: true,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        }}
      />
      <BuildHeader />
      <main className="mx-auto max-w-6xl">
        <section className="grid gap-10 pb-16 pt-6 sm:pt-10 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          <div>
            <p className={eyebrow}>Free starter guide</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] sm:text-5xl">
              Write your first <span className="text-accent">AI policy</span> in an afternoon
            </h1>
            <p className="mt-5 max-w-[60ch] text-lg text-soft">
              Your team is probably already using AI. This free guide walks you through four steps to a one-page AI policy people will actually follow, with a template you can fill in.
            </p>
            <ul className="mt-8 space-y-5">
              {INSIDE.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-sm font-bold text-accent" aria-hidden>
                    {i + 1}
                  </span>
                  <span>
                    <strong className="block text-fg">{s.title}</strong>
                    <span className="text-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:sticky lg:top-6">
            <GuideSignup />
          </div>
        </section>

        <section aria-labelledby="preview-heading" className="max-w-3xl pb-16">
          <p className={eyebrow}>A look inside</p>
          <h2 id="preview-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
            {GUIDE_TITLE}
          </h2>
          <div className="mt-6">
            <GuideBody blocks={preview} />
          </div>
          <ul className="mt-8 space-y-2 text-soft">
            {["A ready-to-use AI register table", "A five-row guide to what information can go into AI", "An eight-part one-page AI policy template", "A rollout plan, a pulse check and a seven-item checklist"].map((t) => (
              <li key={t} className="flex gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted">
            Just want a quick template? See our free{" "}
            <Link href="/learn/ai-policy-template" className="font-semibold text-accent underline-offset-2 hover:underline">
              AI policy template
            </Link>{" "}
            and{" "}
            <Link href="/learn" className="font-semibold text-accent underline-offset-2 hover:underline">
              other plain-English guides
            </Link>
            .
          </p>
        </section>

        <Faqs faqs={FAQS} />
      </main>
      <BuildFooter />
    </div>
  );
}
