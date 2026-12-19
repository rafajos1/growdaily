import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import { BuildFooter, BuildHeader } from "../build/parts";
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
          <h1 className="text-4xl font-extrabold leading-[1.08] [text-wrap:balance] sm:text-5xl">Tell me what&apos;s stuck.</h1>
          <p className="mt-4 max-w-[56ch] text-lg text-soft">A few short questions with Ivy, my intake assistant, about two minutes. Then I reply to find a time for a free 20-minute call. No pitch deck, no pressure.</p>
        </section>
        <section className="mt-7">
          <IntakeChat />
        </section>
      </main>
      <BuildFooter />
    </div>
  );
}
