import type { Metadata } from "next";
import Link from "next/link";
import { GUIDE_READ } from "../../../lib/guide/signup";
import { BuildFooter, BuildHeader, eyebrow } from "../../build/parts";

export const metadata: Metadata = {
  title: "Stop the guide follow-up emails · GrowDaily",
  robots: { index: false, follow: false },
};

type Search = { e?: string; ids?: string; t?: string; done?: string; error?: string };

// A button, not a link that unsubscribes on open, so mail scanners that
// follow links can't stop someone's emails by accident.
export default async function Page({ searchParams }: { searchParams: Promise<Search> }) {
  const q = await searchParams;
  const one = (v?: string) => (typeof v === "string" ? v.slice(0, 300) : "");
  const ready = !!(one(q.e) && one(q.t));
  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <BuildHeader />
      <main className="mx-auto max-w-xl pb-24 pt-10">
        <p className={eyebrow}>Free AI policy starter guide</p>
        {q.done ? (
          <>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.02em]">You&apos;re unsubscribed</h1>
            <p className="mt-4 text-muted">You won&apos;t get any more follow-up emails about the guide. Your copy stays yours to use.</p>
          </>
        ) : q.error || !ready ? (
          <>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.02em]">That link didn&apos;t work</h1>
            <p className="mt-4 text-muted">
              Reply to any of our emails or write to <a href="mailto:hello@growdaily.ai" className="underline">hello@growdaily.ai</a> and we&apos;ll stop them for you.
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.02em]">Stop the follow-up emails?</h1>
            <p className="mt-4 text-muted">We&apos;ll cancel the rest of the short follow-ups about the AI policy guide for {one(q.e)}.</p>
            <form method="post" action="/api/guide/unsubscribe" className="mt-6">
              <input type="hidden" name="e" value={one(q.e)} />
              <input type="hidden" name="ids" value={one(q.ids)} />
              <input type="hidden" name="t" value={one(q.t)} />
              <button type="submit" className="inline-flex min-h-11 items-center rounded-[7px] bg-accent px-5 font-bold text-accent-ink hover:brightness-110">
                Unsubscribe
              </button>
            </form>
          </>
        )}
        <p className="mt-8 text-sm">
          <Link href={GUIDE_READ} className="underline">
            Open the guide
          </Link>
        </p>
      </main>
      <BuildFooter />
    </div>
  );
}
