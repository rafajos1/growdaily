import { createClient } from "@supabase/supabase-js";
import { supabaseSettings } from "../supabase";
import { AGENTS } from "./registry";
import { WINDOW_DAYS, type AgentEvent } from "./monitor";

/**
 * Reads agent_events for the monitor. The website's public key can only add
 * rows to that table, so reading needs the Supabase service role key. It is
 * used here, on the server, and never sent to the browser.
 */

const COLUMNS = "created_at, trace_id, agent, step, status, error, latency_ms, model, input_tokens, output_tokens";
const MAX_ROWS = 5000;

export type MonitorData =
  | { kind: "ok"; events: AgentEvent[]; lastEver: Record<string, AgentEvent | undefined>; truncated: boolean }
  | { kind: "no_key" }
  | { kind: "no_url" }
  | { kind: "missing_table" }
  | { kind: "error"; message: string };

function serviceKey(): string | undefined {
  // Supabase's Vercel integration and its newer API keys use different names for the same key.
  return [process.env.SUPABASE_SERVICE_ROLE_KEY, process.env.SUPABASE_SECRET_KEY].find((v) => v?.trim())?.trim();
}

const isMissingTable = (e: { code?: string; message?: string }) => e.code === "42P01" || e.code === "PGRST205" || /does not exist|schema cache/i.test(e.message ?? "");

export async function readMonitorData(now: Date): Promise<MonitorData> {
  const { url } = supabaseSettings();
  if (!url) return { kind: "no_url" };
  const key = serviceKey();
  if (!key) return { kind: "no_key" };

  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const since = new Date(now.getTime() - WINDOW_DAYS * 24 * 3_600_000).toISOString();

  const { data, error } = await db.from("agent_events").select(COLUMNS).gte("created_at", since).order("created_at", { ascending: false }).limit(MAX_ROWS);
  if (error) return isMissingTable(error) ? { kind: "missing_table" } : { kind: "error", message: [error.code, error.message].filter(Boolean).join(" ").slice(0, 200) };
  const events = (data ?? []) as AgentEvent[];

  // For an agent with nothing this week, find its last run ever, so "quiet" and "overdue" are told apart from "never ran".
  const seen = new Set(events.map((e) => e.agent));
  const lastEver: Record<string, AgentEvent | undefined> = {};
  await Promise.all(
    AGENTS.filter((a) => !seen.has(a.name)).map(async (a) => {
      const { data: rows } = await db.from("agent_events").select(COLUMNS).eq("agent", a.name).order("created_at", { ascending: false }).limit(1);
      lastEver[a.name] = (rows?.[0] as AgentEvent | undefined) ?? undefined;
    }),
  );

  return { kind: "ok", events, lastEver, truncated: events.length >= MAX_ROWS };
}
