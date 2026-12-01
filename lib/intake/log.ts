/**
 * Run log for the agent monitor. Every model call and every saved lead writes
 * one row to agent_events: which agent, which step, whether it worked, how
 * long it took. Logging never throws, so a logging failure can't break a chat.
 */
import { getSupabase } from "../supabase";
import { AGENT_NAME, PROMPT_VERSION } from "./config";

export interface RunEvent {
  traceId: string;
  step: string;
  status: "ok" | "failed";
  error?: string;
  latencyMs?: number;
  model?: string;
  inputTokens?: number;
  outputTokens?: number;
}

export async function logEvent(e: RunEvent): Promise<void> {
  try {
    const { error } = await getSupabase()
      .from("agent_events")
      .insert({
        trace_id: e.traceId,
        agent: AGENT_NAME,
        step: e.step,
        status: e.status,
        error: e.error ? e.error.slice(0, 300) : null,
        latency_ms: e.latencyMs ?? null,
        prompt_version: PROMPT_VERSION,
        model: e.model ?? null,
        input_tokens: e.inputTokens ?? null,
        output_tokens: e.outputTokens ?? null,
      });
    if (error) throw error;
  } catch (err) {
    console.error("Intake event could not be logged", err);
  }
}

/** One row per exchange, so a sample of chats can be read each week. Deleted after 90 days (see supabase/intake.sql). */
export async function logTurn(t: { traceId: string; turn: number; step: string; visitorText: string; reply: string }): Promise<void> {
  try {
    const { error } = await getSupabase()
      .from("intake_turns")
      .insert({ trace_id: t.traceId, turn: t.turn, step: t.step, visitor_text: t.visitorText.slice(0, 600), reply: t.reply.slice(0, 1200), prompt_version: PROMPT_VERSION });
    if (error) throw error;
  } catch (err) {
    console.error("Intake turn could not be logged", err);
  }
}

/** A short ID that ties a chat's messages, events and lead together. */
export function traceIdFrom(raw: unknown): string {
  if (typeof raw === "string" && /^tr_[a-f0-9]{16}$/.test(raw)) return raw;
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return `tr_${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}
