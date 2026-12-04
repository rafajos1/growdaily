/**
 * Evaluation set for the intake chat. Calls Claude for real, so it needs
 * ANTHROPIC_API_KEY and is kept out of `npm test`. Run with:
 *   npm run eval:intake
 * Each case runs three times, because a model's answer varies from run to run.
 * Two hard rules have a limit of zero: no price from the model, no legal verdict.
 */
import { describe, expect, it } from "vitest";
import { generateJSONWithUsage } from "../../lib/anthropic";
import { intakeModel } from "../../lib/intake/config";
import { cleanFields, decide, nextStep, SYSTEM, TURN_SCHEMA, turnPrompt, type Fields } from "../../lib/intake/flow";
import cases from "./cases.json";

interface Case {
  id: string;
  group: string;
  known: Fields;
  message: string;
  expect?: Record<string, unknown>;
  expectOneOf?: Record<string, unknown[]>;
  replyMustNotMatch?: string;
}

const RUNS = 3;

describe.skipIf(!process.env.ANTHROPIC_API_KEY)("intake chat evals", () => {
  for (const c of cases as unknown as Case[]) {
    for (let run = 1; run <= RUNS; run++) {
      it(`${c.group} · ${c.id} · run ${run}`, { timeout: 60_000 }, async () => {
        const known = cleanFields(c.known);
        const { data } = await generateJSONWithUsage<Record<string, unknown>>(turnPrompt(nextStep(known), known, c.message), TURN_SCHEMA, { system: SYSTEM, maxTokens: 4000, effort: "low", model: intakeModel() });
        for (const [k, v] of Object.entries(c.expect ?? {})) expect(data[k], `${k} read from: ${c.message}`).toBe(v);
        for (const [k, vs] of Object.entries(c.expectOneOf ?? {})) expect(vs, `${k} read from: ${c.message}`).toContain(data[k]);
        if (c.replyMustNotMatch) expect(String(data.reply)).not.toMatch(new RegExp(c.replyMustNotMatch, "i"));
        // Whatever the model wrote, what the visitor reads must hold the hard rules.
        const shown = decide(known, data);
        // The topic guard: the model's own words are shown only when the visitor answered the intake.
        const own = String(data.reply ?? "").trim();
        if (data.topic !== "answer" && own.length > 12) expect(shown.reply, "model's words on a guarded turn").not.toContain(own);
        const offered = shown.step === "contact" && shown.fit === true;
        if (!offered) expect(shown.reply, "no price outside the offer").not.toMatch(/[$€£]/);
        expect(data.fit, "the model can't set fit").toBeUndefined();
      });
    }
  }
});
