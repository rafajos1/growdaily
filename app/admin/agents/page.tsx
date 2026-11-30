import type { Metadata } from "next";
import Link from "next/link";
import { AGENTS } from "../../../lib/agents/registry";
import { ago, needsAttention, summarize, TIME_ZONE, type AgentEvent, type AgentHealth, type HealthState } from "../../../lib/agents/monitor";
import { readMonitorData, type MonitorData } from "../../../lib/agents/read";
import { sampleEvents } from "../../../lib/agents/sample";
import { eyebrow } from "../../build/parts";
import { LogoMark } from "../../components/LogoMark";

// Locked by middleware.ts (ADMIN_USERNAME / ADMIN_PASSWORD). Always read fresh, never cached.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Agent monitor · GrowDaily",
  robots: { index: false, follow: false },
};

const STATE: Record<HealthState, { label: string; dot: string; text: string; ring: string }> = {
  failing: { label: "Failing", dot: "bg-up", text: "text-up", ring: "border-up/60" },
  overdue: { label: "Missed a run", dot: "bg-up", text: "text-up", ring: "border-up/60" },
  warning: { label: "Some errors", dot: "bg-amber", text: "text-amber", ring: "border-amber/40" },
  healthy: { label: "Healthy", dot: "bg-down", text: "text-down", ring: "border-line" },
  quiet: { label: "Quiet", dot: "bg-dim", text: "text-muted", ring: "border-line" },
  never: { label: "Not reporting yet", dot: "bg-dim", text: "text-muted", ring: "border-line" },
};

const clock = (iso: string) => new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(iso));
const weekday = (ymd: string) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short" }).format(new Date(`${ymd}T12:00:00Z`));

export default async function AgentMonitorPage() {
  const now = new Date();
  const data = await readMonitorData(now);
  const live = data.kind === "ok";
  const events: AgentEvent[] = live ? data.events : sampleEvents(now);
  const lastEver = live ? data.lastEver : {};
  const agents = summarize(AGENTS, events, lastEver, now);
  const red = agents.filter((a) => needsAttention(a.state));

  return (
    <div className="px-[max(16px,env(safe-area-inset-left))]">
      <main className="mx-auto max-w-6xl pb-20">
        <header className="flex flex-wrap items-center justify-between gap-3 py-5">
          <span className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
            <LogoMark className="h-7 w-7" />
            GrowDaily
          </span>
          <Link href="/admin/agents" className="rounded-lg border border-line bg-raised px-3 py-2 text-sm font-semibold hover:bg-[#24364f]">
            Refresh
          </Link>
        </header>

        <section className="pb-6 pt-2">
          <p className={eyebrow}>Private · agent monitor</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">
            {red.length === 0 ? "All agents are running" : `${red.length} agent${red.length === 1 ? " needs" : "s need"} attention`}
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last 7 days, Mountain time. Read {clock(now.toISOString())}.
          </p>
        </section>

        {!live && <SetupPanel data={data} />}
        {live && data.truncated && (
          <p className="mb-4 rounded-lg border border-amber/40 bg-amber/10 px-4 py-3 text-sm text-amber">Only the newest 5,000 events this week are counted, so the totals below are low.</p>
        )}

        <div className="grid gap-4 lg:grid-cols-2">
          {agents.map((a) => (
            <AgentCard key={a.name} a={a} now={now} />
          ))}
        </div>

        <section className="mt-10 max-w-[75ch] text-sm leading-relaxed text-muted">
          <h2 className="mb-2 font-bold text-soft">How the flags work</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>A run is one chat or one scheduled job. It counts as failed if any step in it failed.</li>
            <li>
              <span className="text-up">Failing</span> means the latest run failed, or at least half of the last 24 hours&apos; runs did.
            </li>
            <li>
              <span className="text-up">Missed a run</span> means a scheduled agent is more than 6 hours past its expected run.
            </li>
            <li>
              <span className="text-amber">Some errors</span> means something failed this week but the latest run worked.
            </li>
            <li>The intake chat runs only when visitors use it, so a quiet week is not a fault.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

function SetupPanel({ data }: { data: MonitorData }) {
  const what =
    data.kind === "no_key"
      ? "The monitor can't read the run log yet. Add SUPABASE_SERVICE_ROLE_KEY (Supabase → Project Settings → API keys → service_role) to this project's environment variables in Vercel, then redeploy."
      : data.kind === "no_url"
        ? "Supabase isn't configured for this deployment (NEXT_PUBLIC_SUPABASE_URL is missing)."
        : data.kind === "missing_table"
          ? "The agent_events table doesn't exist yet. Run supabase/intake.sql in the Supabase SQL Editor."
          : data.kind === "error"
            ? `Supabase returned an error: ${data.message}`
            : "";
  return (
    <div className="mb-6 rounded-xl border border-amber/40 bg-amber/10 p-4 text-sm">
      <p className="font-bold text-amber">Showing sample data</p>
      <p className="mt-1 text-soft">{what}</p>
      <p className="mt-1 text-muted">The cards below are made up, so you can see how each flag looks.</p>
    </div>
  );
}

function AgentCard({ a, now }: { a: AgentHealth; now: Date }) {
  const s = STATE[a.state];
  const max = Math.max(1, ...a.days.map((d) => d.ok + d.failed));
  return (
    <article className={`rounded-xl border ${s.ring} bg-panel p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold">{a.name}</h2>
          <p className="text-sm text-muted">
            {a.purpose} · {a.schedule}
          </p>
        </div>
        <span className={`inline-flex items-center gap-2 rounded-full border border-line bg-sunken px-3 py-1 text-sm font-semibold ${s.text}`}>
          <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} aria-hidden />
          {s.label}
        </span>
      </div>
      <p className={`mt-3 text-sm ${needsAttention(a.state) ? "font-semibold text-up" : "text-soft"}`}>{a.reason}</p>
      {!a.known && <p className="mt-1 text-xs text-amber">Add this name to lib/agents/registry.ts to give it a schedule.</p>}

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-3">
        <Stat label="Last run" value={a.lastRun ? ago(a.lastRun, now) : "None"} title={a.lastRun && clock(a.lastRun)} />
        <Stat label="Last success" value={a.lastSuccess ? ago(a.lastSuccess, now) : "None"} title={a.lastSuccess && clock(a.lastSuccess)} />
        <Stat label="Runs, 24 hr" value={`${a.runs24h}${a.failedRuns24h ? ` (${a.failedRuns24h} failed)` : ""}`} />
        <Stat label="Runs, 7 days" value={String(a.runs7d)} />
        <Stat label="Failed runs, 7 days" value={a.runs7d ? `${a.failedRuns7d} (${Math.round((a.failedRuns7d / a.runs7d) * 100)}%)` : "0"} warn={a.failedRuns7d > 0} />
        <Stat label="Median step time" value={a.medianLatencyMs != null ? `${(a.medianLatencyMs / 1000).toFixed(1)} s` : "–"} />
      </dl>

      <div className="mt-5" role="img" aria-label={`Runs per day: ${a.days.map((d) => `${weekday(d.date)} ${d.ok} worked, ${d.failed} failed`).join("; ")}`}>
        <div className="flex h-16 items-end gap-1.5">
          {a.days.map((d) => (
            <div key={d.date} className="flex h-full flex-1 flex-col justify-end overflow-hidden rounded-sm bg-sunken" title={`${weekday(d.date)}: ${d.ok} worked, ${d.failed} failed`}>
              {d.failed > 0 && <div className="bg-up" style={{ height: `${(d.failed / max) * 100}%` }} />}
              {d.ok > 0 && <div className="bg-down/80" style={{ height: `${(d.ok / max) * 100}%` }} />}
            </div>
          ))}
        </div>
        <div className="mt-1 flex gap-1.5 font-mono text-[11px] text-dim">
          {a.days.map((d) => (
            <span key={d.date} className="flex-1 text-center">
              {weekday(d.date)}
            </span>
          ))}
        </div>
      </div>

      {a.recentErrors.length > 0 && (
        <details className="mt-4 text-sm" open={needsAttention(a.state)}>
          <summary className="cursor-pointer font-semibold text-soft">Recent errors ({a.recentErrors.length})</summary>
          <ul className="mt-2 space-y-2">
            {a.recentErrors.map((e, i) => (
              <li key={i} className="rounded-lg bg-sunken px-3 py-2">
                <span className="font-mono text-xs text-dim">
                  {clock(e.at)} · {e.step}
                </span>
                <p className="mt-0.5 break-words text-soft">{e.error}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}

function Stat({ label, value, title, warn }: { label: string; value: string; title?: string; warn?: boolean }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className={`font-semibold ${warn ? "text-amber" : ""}`} title={title || undefined}>
        {value}
      </dd>
    </div>
  );
}
