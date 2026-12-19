import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import { BOOKING_URL } from "../../lib/build/contact";
import { BuildFooter, BuildHeader, btnPrimary } from "../build/parts";
import { IntakeChat } from "../components/IntakeChat";

export const metadata: Metadata = pageMetadata({
  title: "Book a Free 20-Minute Call · GrowDaily",
  description: "Tell Ivy, GrowDaily's intake assistant, what you're trying to get shipped. A few short questions, then Rafael replies to find a time for a free 20-minute call.",
  path: "/start",
});

export default function Page() {
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <BuildHeader />
      <main className="mx-auto max-w-3xl pb-20">
        <section className="pt-6 sm:pt-10">
          <h1 className="text-4xl font-extrabold leading-[1.08] [text-wrap:balance] sm:text-5xl">Book your free 20-minute call.</h1>
          <p className="mt-4 max-w-[56ch] text-lg text-soft">Tell me what&apos;s stuck and I&apos;ll reply to set a time. Answer a few quick questions from Ivy, my intake assistant, or skip them.</p>
          {BOOKING_URL && (
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-5`}>
              Pick a time on my calendar
            </a>
          )}
        </section>
        <section className="mt-7">
          <IntakeChat />
        </section>
      </main>
      <BuildFooter />
    </div>
  );
}
