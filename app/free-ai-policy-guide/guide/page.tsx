import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUIDE_MD, GUIDE_UPDATED } from "../../../lib/guide/content";
import { guideHeadings, parseGuide } from "../../../lib/guide/markdown";
import { GUIDE_PAGE, GUIDE_TITLE } from "../../../lib/guide/signup";
import { BuildFooter, BuildHeader, eyebrow } from "../../build/parts";
import { anchor, GuideBody } from "../GuideBody";
import { PrintButton } from "./PrintButton";

// The full guide is for people who signed up, so search engines index the sign-up page instead.
export const metadata: Metadata = {
  title: `${GUIDE_TITLE} · GrowDaily`,
  description: "Your copy of GrowDaily's free AI policy starter guide.",
  alternates: { canonical: GUIDE_PAGE },
  robots: { index: false, follow: true },
};

const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function Page() {
  const blocks = parseGuide(GUIDE_MD);
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))] print:px-0">
      <div className="print:hidden">
        <BuildHeader />
      </div>
      <main className="mx-auto max-w-3xl pb-20 pt-6 sm:pt-10">
        <p className={eyebrow}>Free starter guide · Updated {longDate(GUIDE_UPDATED)}</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] sm:text-5xl print:text-black">{GUIDE_TITLE}</h1>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <PrintButton />
          <Link href="/start" className="inline-flex min-h-11 items-center gap-2 rounded-[7px] bg-accent px-4 font-bold text-accent-ink hover:brightness-110">
            Get help putting it in place <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <nav aria-label="In this guide" className="mt-8 rounded-xl border border-line bg-panel p-5 print:hidden">
          <p className="font-semibold">In this guide</p>
          <ol className="mt-2 grid gap-1 text-sm text-muted sm:grid-cols-2">
            {guideHeadings(blocks).map((h) => (
              <li key={h}>
                <a href={`#${anchor(h)}`} className="hover:text-fg">
                  {h}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-8">
          <GuideBody blocks={blocks} />
        </div>
      </main>
      <div className="print:hidden">
        <BuildFooter />
      </div>
    </div>
  );
}
