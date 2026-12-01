/**
 * The agents the monitor at /admin/agents expects to see. Each agent writes one
 * row per run (or per model call) to the agent_events table in Supabase, under
 * the exact name given here. See lib/agents/README.md for how an agent logs.
 *
 * everyHours: how often a scheduled agent should run. The monitor flags it as
 * overdue when the last run is older than everyHours + graceHours. Leave it out
 * for agents that only run when someone uses them (the intake chat).
 */
export interface AgentSpec {
  name: string;
  purpose: string;
  everyHours?: number;
  graceHours?: number;
}

export const AGENTS: AgentSpec[] = [
  { name: "Intake chatbot", purpose: "Workshop intake chat on growdaily.ai/start" },
  { name: "Gmail lead checker", purpose: "Checks Gmail for new leads each day", everyHours: 24, graceHours: 6 },
  { name: "Calendar agent", purpose: "Daily calendar check", everyHours: 24, graceHours: 6 },
  // Cadence not decided yet; add everyHours once it runs on a schedule.
  { name: "Marketing agent", purpose: "Drafts marketing posts for review (never publishes)" },
  // Delivery agents: run when a lead becomes a client engagement, not on a schedule.
  { name: "AI governance agent", purpose: "Runs the AI governance audit for a client (register, controls, policy, report)" },
  { name: "ADKAR change agent", purpose: "Plans and measures adoption for a client's AI change (heatmap, change plan, scorecard)" },
];
