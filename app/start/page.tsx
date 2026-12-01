import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import { BuildFooter, BuildHeader } from "../build/parts";
import { IntakeChat } from "../components/IntakeChat";

export const metadata: Metadata = pageMetadata({
  title: "See If Our AI Governance Workshop Fits Your Team · GrowDaily",
  description: "Answer a few short questions and find out whether GrowDaily's AI governance workshop fits your team, then book a free 20-minute call with Rafael.",
  path: "/start",
});

export default function Page() {
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <BuildHeader />
      <main className="mx-auto max-w-3xl pb-20">
        <section className="pt-6 sm:pt-10">
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] sm:text-5xl">
            Is the workshop right for <span className="text-amber">your team?</span>
          </h1>
          <p className="mt-4 max-w-[56ch] text-lg text-soft">A few short questions, about two minutes. If it&apos;s a fit, the next step is a free 20-minute call with Rafael.</p>
        </section>
        <section className="mt-7">
          <IntakeChat />
        </section>
      </main>
      <BuildFooter />
    </div>
  );
}
