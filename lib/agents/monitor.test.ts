import { describe, expect, it } from "vitest";
import { lastDays, summarize, type AgentEvent } from "./monitor";
import type { AgentSpec } from "./registry";
import { sampleEvents } from "./sample";
import { AGENTS } from "./registry";

const NOW = new Date("2026-11-30T21:00:00Z");
const hoursAgo = (h: number) => new Date(NOW.getTime() - h * 3_600_000).toISOString();

function ev(agent: string, trace: string, h: number, status: "ok" | "failed" = "ok", step = "run", error: string | null = null): AgentEvent {
  return { created_at: hoursAgo(h), trace_id: trace, agent, step, status, error, latency_ms: 1000, model: null, input_tokens: 10, output_tokens: 5 };
}

const DAILY: AgentSpec = { name: "Daily", purpose: "", everyHours: 24, graceHours: 6 };
const ON_DEMAND: AgentSpec = { name: "Chat", purpose: "" };
const one = (spec: AgentSpec, events: AgentEvent[], lastEver: Record<string, AgentEvent | undefined> = {}) => summarize([spec], events, lastEver, NOW)[0];

describe("agent monitor", () => {
  it("calls a daily agent healthy when it ran in time and worked", () => {
    const h = one(DAILY, [ev("Daily", "a", 5), ev("Daily", "b", 29)]);
    expect(h.state).toBe("healthy");
    expect(h.runs7d).toBe(2);
  });

  it("flags a daily agent as missed once it's past its schedule plus grace", () => {
    expect(one(DAILY, [ev("Daily", "a", 31)]).state).toBe("overdue");
    expect(one(DAILY, [ev("Daily", "a", 31)]).reason).toMatch(/last run was 31 hr ago/);
    expect(one(DAILY, [ev("Daily", "a", 29)]).state).toBe("healthy");
  });

  it("flags a daily agent as missed when its last run is older than the window", () => {
    expect(one(DAILY, [], { Daily: ev("Daily", "old", 24 * 10) }).state).toBe("overdue");
  });

  it("flags failing when the latest run failed", () => {
    const h = one(DAILY, [ev("Daily", "a", 2, "failed", "send", "401"), ev("Daily", "b", 26)]);
    expect(h.state).toBe("failing");
    expect(h.recentErrors[0]).toMatchObject({ step: "send", error: "401" });
  });

  it("counts a run as failed if any of its steps failed", () => {
    const h = one(ON_DEMAND, [ev("Chat", "t1", 3, "failed", "reply", "timeout"), ev("Chat", "t1", 2.9, "ok", "reply"), ev("Chat", "t2", 1)]);
    expect(h.runs7d).toBe(2);
    expect(h.failedRuns7d).toBe(1);
  });

  it("flags failing when half of the last day's runs failed, even if the latest worked", () => {
    const h = one(ON_DEMAND, [ev("Chat", "t1", 5, "failed"), ev("Chat", "t2", 1)]);
    expect(h.state).toBe("failing");
  });

  it("shows some errors when an older failure was followed by working runs", () => {
    const h = one(ON_DEMAND, [ev("Chat", "t1", 60, "failed"), ev("Chat", "t2", 3), ev("Chat", "t3", 2), ev("Chat", "t4", 1)]);
    expect(h.state).toBe("warning");
  });

  it("doesn't flag a chat agent for a quiet week", () => {
    expect(one(ON_DEMAND, [], { Chat: ev("Chat", "old", 24 * 12) }).state).toBe("quiet");
  });

  it("marks agents that never reported, without a red flag", () => {
    expect(one(DAILY, []).state).toBe("never");
    expect(one(ON_DEMAND, []).state).toBe("never");
  });

  it("gives agents that aren't in the list their own card", () => {
    const all = summarize([DAILY], [ev("Mystery", "m", 1)], {}, NOW);
    expect(all.map((a) => [a.name, a.known])).toContainEqual(["Mystery", false]);
  });

  it("buckets runs into the last 7 Denver days", () => {
    expect(lastDays(NOW)).toEqual(["2026-11-24", "2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30"]);
    // 02:00 UTC on Nov 30 is still Nov 29 in Denver.
    const h = summarize([ON_DEMAND], [{ ...ev("Chat", "x", 0), created_at: "2026-11-30T02:00:00Z" }], {}, NOW)[0];
    expect(h.days.find((d) => d.date === "2026-11-29")?.ok).toBe(1);
  });

  it("puts agents that need attention first, and the sample data shows each flag", () => {
    const states = summarize(AGENTS, sampleEvents(NOW), {}, NOW).map((a) => [a.name, a.state]);
    expect(states).toEqual([
      ["Calendar agent", "failing"],
      ["Gmail lead checker", "overdue"],
      ["Intake chatbot", "warning"],
      ["AI governance agent", "healthy"],
      ["ADKAR change agent", "healthy"],
      ["Marketing agent", "never"],
    ]);
  });
});
