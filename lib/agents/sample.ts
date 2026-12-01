import type { AgentEvent } from "./monitor";

/**
 * Made-up runs, shown only while the monitor can't read real data yet, so the
 * page can be checked before the Supabase setup is done. Clearly labelled on screen.
 */
export function sampleEvents(now: Date): AgentEvent[] {
  const at = (hoursAgo: number) => new Date(now.getTime() - hoursAgo * 3_600_000).toISOString();
  const row = (agent: string, trace: string, hoursAgo: number, step: string, status: "ok" | "failed", error: string | null = null, latency = 1800): AgentEvent => ({
    created_at: at(hoursAgo),
    trace_id: trace,
    agent,
    step,
    status,
    error,
    latency_ms: latency,
    model: "sample",
    input_tokens: status === "ok" ? 900 : null,
    output_tokens: status === "ok" ? 220 : null,
  });

  const events: AgentEvent[] = [];
  // Intake chat: a few chats a day, one failed model call on Thursday.
  [3, 9, 20, 30, 46, 52, 75, 99, 120, 140].forEach((h, i) => {
    events.push(row("Intake chatbot", `tr_sample_in_${i}`, h, "reply", "ok", null, 1500 + i * 90));
    events.push(row("Intake chatbot", `tr_sample_in_${i}`, h - 0.05, "reply", "ok", null, 1700 + i * 60));
  });
  events.push(row("Intake chatbot", "tr_sample_in_x", 70, "reply", "failed", "Model call timed out after 30s"));
  // Gmail lead checker: ran daily, then stopped two days ago.
  [50, 74, 98, 122, 146].forEach((h, i) => events.push(row("Gmail lead checker", `tr_sample_gm_${i}`, h, "run", "ok")));
  // Calendar agent: daily, latest run failed.
  [2, 26, 50, 74, 98, 122, 146].forEach((h, i) => events.push(row("Calendar agent", `tr_sample_cal_${i}`, h, "run", i === 0 ? "failed" : "ok", i === 0 ? "Google Calendar connector returned 401 (sign-in expired)" : null)));
  // Governance and ADKAR agents: on demand, a few steps of one client engagement each.
  ["intake", "register", "controls"].forEach((step, i) => events.push(row("AI governance agent", "tr_sample_gov_0", 30 - i, step, "ok")));
  ["survey", "heatmap"].forEach((step, i) => events.push(row("ADKAR change agent", "tr_sample_adk_0", 28 - i, step, "ok")));
  return events;
}
