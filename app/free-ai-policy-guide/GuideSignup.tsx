"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { GUIDE_READ } from "../../lib/guide/signup";

const label = "text-sm font-semibold text-soft";
const input = "min-h-12 rounded-[7px] border border-line bg-sunken px-3.5 text-base text-fg outline-none focus:border-accent";
const STORE = "growdaily-ai-policy-guide";

/** The sign-up form that unlocks the guide. Remembers a sign-up in this browser. */
export function GuideSignup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [orgType, setOrgType] = useState("Business");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORE)) setDone(true);
    } catch {}
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/guide/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, organization, orgType, website }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      try {
        localStorage.setItem(STORE, new Date().toISOString());
      } catch {}
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (done)
    return (
      <div className="rounded-2xl border border-accent/40 bg-accent/[0.06] p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">You&apos;re in</p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Your guide is ready</h2>
        <p className="mt-2 text-muted">We&apos;ve also emailed you a link, so you can come back to it anytime.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={GUIDE_READ} className="inline-flex min-h-12 items-center gap-2 rounded-[7px] bg-accent px-5 font-bold text-accent-ink hover:brightness-110">
            <FileText className="h-4 w-4" aria-hidden /> Open the guide
          </Link>
          <Link href="/start" className="inline-flex min-h-12 items-center gap-2 rounded-[7px] border border-line bg-raised px-5 font-semibold text-fg hover:bg-raised-hover">
            Want help putting it in place? <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-2xl border border-line bg-raised p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Free download</p>
      <h2 className="text-2xl font-extrabold tracking-tight">Get the starter guide</h2>
      <div className="grid gap-1.5">
        <label htmlFor="g-name" className={label}>
          Your name
        </label>
        <input id="g-name" className={input} value={name} maxLength={100} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="g-email" className={label}>
          Work email
        </label>
        <input id="g-email" type="email" className={input} value={email} maxLength={200} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="g-org" className={label}>
          Organization
        </label>
        <input id="g-org" className={input} value={organization} maxLength={120} onChange={(e) => setOrganization(e.target.value)} required autoComplete="organization" />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="g-type" className={label}>
          Type of organization
        </label>
        <select id="g-type" className={input} value={orgType} onChange={(e) => setOrgType(e.target.value)}>
          <option>Business</option>
          <option>Nonprofit</option>
          <option>Something else</option>
        </select>
      </div>
      <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {error && (
        <p role="alert" className="text-sm font-semibold text-up">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="mt-1 min-h-12 rounded-[7px] bg-accent px-5 font-bold text-accent-ink hover:brightness-110 disabled:opacity-60">
        {busy ? "Sending…" : "Send me the guide"}
      </button>
      <p className="text-xs text-dim">
        We&apos;ll email you the guide and the occasional note on using AI safely. Unsubscribe anytime. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
