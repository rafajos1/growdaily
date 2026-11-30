/**
 * Turns rows from agent_events into one health summary per agent, for the
 * monitor at /admin/agents. Pure functions only, so the rules can be tested.
 *
 * A "run" is one trace_id: one intake chat, or one run of a scheduled agent.
 * A run counts as failed if any of its steps failed.
 */
import type { AgentSpec } from "./registry";

export const TIME_ZONE = "America/Denver";
export const WINDOW_DAYS = 7;

/** The agent_events columns the monitor reads (see supabase/intake.sql). */
export interface AgentEvent {
  created_at: string;
  trace_id: string;
  agent: string;
  step: string;
  status: "ok" | "failed";
  error: string | null;
  latency_ms: number | null;
  model: string | null;
  input_tokens: number | null;
  output_tokens: number | null;
}

export type HealthState = "failing" | "overdue" | "warning" | "healthy" | "quiet" | "never";

export interface DayCount {
  date: string; // YYYY-MM-DD in Denver time
  ok: number;
  failed: number;
}

export interface AgentHealth {
  name: string;
  purpose: string;
  schedule: string;
  known: boolean;
  state: HealthState;
  reason: string;
  lastRun?: string;
  lastSuccess?: string;
  lastFailure?: string;
  runs7d: number;
  failedRuns7d: number;
  runs24h: number;
  failedRuns24h: number;
  medianLatencyMs?: number;
  tokens7d: number;
  days: DayCount[];
  recentErrors: { at: string; step: string; error: string }[];
}

const HOUR = 3_600_000;

/** Red states come first, so the agents that need attention are at the top. */
export const STATE_ORDER: HealthState[] = ["failing", "overdue", "warning", "healthy", "quiet", "never"];
export const needsAttention = (s: HealthState) => s === "failing" || s === "overdue";

export function dayKey(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

export function lastDays(now: Date, n = WINDOW_DAYS): string[] {
  const keys: string[] = [];
  for (let i = n - 1; i >= 0; i--) keys.push(dayKey(new Date(now.getTime() - i * 24 * HOUR)));
  // Around a daylight-saving change two instants can share a day; keep each day once.
  return [...new Set(keys)];
}

function scheduleLabel(spec: AgentSpec): string {
  if (!spec.everyHours) return "Runs when used";
  if (spec.everyHours === 24) return "Daily";
  if (spec.everyHours === 168) return "Weekly";
  return `Every ${spec.everyHours} hours`;
}

export function ago(fromIso: string, now: Date): string {
  const mins = Math.max(0, Math.round((now.getTime() - new Date(fromIso).getTime()) / 60_000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 48) return `${hours} hr ago`;
  return `${Math.round(hours / 24)} days ago`;
}

function median(xs: number[]): number | undefined {
  if (!xs.length) return undefined;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

interface Run {
  start: number;
  failed: boolean;
}

function runsFrom(events: AgentEvent[]): Run[] {
  const byTrace = new Map<string, Run>();
  for (const e of events) {
    const t = new Date(e.created_at).getTime();
    const r = byTrace.get(e.trace_id);
    if (!r) byTrace.set(e.trace_id, { start: t, failed: e.status === "failed" });
    else {
      r.start = Math.min(r.start, t);
      r.failed ||= e.status === "failed";
    }
  }
  return [...byTrace.values()];
}

/**
 * @param events     agent_events rows from the last WINDOW_DAYS days, any order.
 * @param lastEver   for agents with no rows in the window, their newest row ever (if any).
 */
export function summarize(specs: AgentSpec[], events: AgentEvent[], lastEver: Record<string, AgentEvent | undefined>, now: Date): AgentHealth[] {
  const byAgent = new Map<string, AgentEvent[]>();
  for (const e of events) {
    const list = byAgent.get(e.agent) ?? [];
    list.push(e);
    byAgent.set(e.agent, list);
  }

  // Agents that log under a name the registry doesn't know still get a card, so nothing is hidden.
  const all: { spec: AgentSpec; known: boolean }[] = specs.map((spec) => ({ spec, known: true }));
  for (const name of byAgent.keys()) {
    if (!specs.some((s) => s.name === name)) all.push({ spec: { name, purpose: "Logs here but isn't in the monitor's list yet" }, known: false });
  }

  const days = lastDays(now);
  const health = all.map(({ spec, known }) => summarizeOne(spec, known, byAgent.get(spec.name) ?? [], lastEver[spec.name], now, days));
  return health.sort((a, b) => STATE_ORDER.indexOf(a.state) - STATE_ORDER.indexOf(b.state));
}

function summarizeOne(spec: AgentSpec, known: boolean, events: AgentEvent[], lastEverRow: AgentEvent | undefined, now: Date, dayKeys: string[]): AgentHealth {
  const sorted = [...events].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const latest = sorted[0] ?? lastEverRow;
  const runs = runsFrom(events);
  const cutoff24h = now.getTime() - 24 * HOUR;
  const runs24 = runs.filter((r) => r.start >= cutoff24h);

  const counts = new Map(dayKeys.map((k) => [k, { date: k, ok: 0, failed: 0 }]));
  for (const r of runs) {
    const c = counts.get(dayKey(new Date(r.start)));
    if (c) c[r.failed ? "failed" : "ok"]++;
  }

  const h: AgentHealth = {
    name: spec.name,
    purpose: spec.purpose,
    schedule: scheduleLabel(spec),
    known,
    state: "healthy",
    reason: "",
    lastRun: latest?.created_at,
    lastSuccess: sorted.find((e) => e.status === "ok")?.created_at ?? (lastEverRow?.status === "ok" ? lastEverRow.created_at : undefined),
    lastFailure: sorted.find((e) => e.status === "failed")?.created_at ?? (lastEverRow?.status === "failed" ? lastEverRow.created_at : undefined),
    runs7d: runs.length,
    failedRuns7d: runs.filter((r) => r.failed).length,
    runs24h: runs24.length,
    failedRuns24h: runs24.filter((r) => r.failed).length,
    medianLatencyMs: median(events.filter((e) => e.status === "ok" && e.latency_ms != null).map((e) => e.latency_ms as number)),
    tokens7d: events.reduce((n, e) => n + (e.input_tokens ?? 0) + (e.output_tokens ?? 0), 0),
    days: [...counts.values()],
    recentErrors: sorted
      .filter((e) => e.status === "failed")
      .slice(0, 5)
      .map((e) => ({ at: e.created_at, step: e.step, error: e.error?.trim() || "No error message logged" })),
  };

  if (!latest) {
    h.state = "never";
    h.reason = spec.everyHours ? "Hasn't reported a run yet. It goes red once it's set up and misses a run." : "Hasn't reported a run yet.";
    return h;
  }

  const sinceLast = now.getTime() - new Date(latest.created_at).getTime();
  if (spec.everyHours && sinceLast > (spec.everyHours + (spec.graceHours ?? 0)) * HOUR) {
    h.state = "overdue";
    h.reason = `Expected ${h.schedule.toLowerCase()}, but the last run was ${ago(latest.created_at, now)}.`;
    return h;
  }

  if (latest.status === "failed") {
    h.state = "failing";
    h.reason = `The latest run failed ${ago(latest.created_at, now)} at the "${latest.step}" step.`;
    return h;
  }

  if (runs24.length >= 2 && h.failedRuns24h * 2 >= runs24.length) {
    h.state = "failing";
    h.reason = `${h.failedRuns24h} of ${runs24.length} runs failed in the last 24 hours.`;
    return h;
  }

  if (h.failedRuns7d > 0) {
    h.state = "warning";
    h.reason = `${h.failedRuns7d} of ${h.runs7d} runs had a failure this week; the latest run worked.`;
    return h;
  }

  if (!runs.length) {
    h.state = "quiet";
    h.reason = `No runs this week. The last one was ${ago(latest.created_at, now)} and it worked.`;
    return h;
  }

  h.reason = `${h.runs7d} run${h.runs7d === 1 ? "" : "s"} this week, no failures.`;
  return h;
}
