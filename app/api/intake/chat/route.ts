import { NextResponse } from "next/server";
import { generateJSONWithUsage } from "../../../../lib/anthropic";
import { DAILY_MESSAGES, intakeModel, MAX_MESSAGE, MAX_TURNS } from "../../../../lib/intake/config";
import { CAP_TEXT, cleanFields, decide, nextStep, SYSTEM, TROUBLE_TEXT, TURN_SCHEMA, turnPrompt } from "../../../../lib/intake/flow";
import { logEvent, logTurn, traceIdFrom } from "../../../../lib/intake/log";
import { allowDaily, clientIp } from "../../../../lib/rateLimit";

/**
 * One exchange of the intake chat. The browser sends back what is known so
 * far; this route reads the new message into fields with Claude, then code
 * decides the next question, the fit and the offer. If anything fails the
 * visitor is sent to the plain form: never silence.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const traceId = traceIdFrom(body.traceId);
  const known = cleanFields(body.fields);
  const message = typeof body.message === "string" ? body.message.replace(/\s+/g, " ").trim() : "";
  if (!message) return NextResponse.json({ error: "Type a message first." }, { status: 400 });
  if (message.length > MAX_MESSAGE) return NextResponse.json({ error: `Keep your message under ${MAX_MESSAGE} characters.` }, { status: 400 });

  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ traceId, fields: known, fallback: true, reason: "no_api_key", reply: TROUBLE_TEXT });
  if (!allowDaily(`intake:${clientIp(req)}`, DAILY_MESSAGES)) {
    return NextResponse.json({ traceId, fields: known, fallback: true, reason: "daily_limit", reply: "That's a lot of messages for one day. Use the short form below and Rafael will reply to you." });
  }
  // The turn cap is counted here, per chat, so the browser can't reset it.
  if (!allowDaily(`intake-chat:${traceId}`, MAX_TURNS)) {
    return NextResponse.json({ traceId, fields: known, step: "contact", wantsHuman: true, reply: CAP_TEXT });
  }

  const step = nextStep(known);
  const started = Date.now();
  try {
    const run = await generateJSONWithUsage(turnPrompt(step, known, message), TURN_SCHEMA, { system: SYSTEM, maxTokens: 4000, effort: "low", model: intakeModel() });
    const result = decide(known, run.data);
    const turn = typeof body.turn === "number" && Number.isFinite(body.turn) ? Math.max(1, Math.min(99, Math.floor(body.turn))) : 1;
    await Promise.all([
      logEvent({ traceId, step, status: "ok", latencyMs: Date.now() - started, model: run.model, inputTokens: run.inputTokens, outputTokens: run.outputTokens }),
      logTurn({ traceId, turn, step, visitorText: message, reply: result.reply }),
    ]);
    return NextResponse.json({ traceId, ...result });
  } catch (err) {
    console.error("Intake chat failed", err);
    await logEvent({ traceId, step, status: "failed", error: err instanceof Error ? err.message : "Unknown error", latencyMs: Date.now() - started });
    // The reason names the kind of failure only, so it is safe to show in the browser's network tab.
    return NextResponse.json({ traceId, fields: known, fallback: true, reason: "model_error", reply: TROUBLE_TEXT });
  }
}
