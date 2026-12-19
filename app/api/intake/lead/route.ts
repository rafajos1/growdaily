import { NextResponse } from "next/server";
import { PROMPT_VERSION } from "../../../../lib/intake/config";
import { cleanFields, cleanWords, isFit, validateContact } from "../../../../lib/intake/flow";
import { logEvent, traceIdFrom } from "../../../../lib/intake/log";
import { sendLeadAlert, type Lead } from "../../../../lib/intake/notify";
import { allowDaily, clientIp } from "../../../../lib/rateLimit";
import { getSupabase } from "../../../../lib/supabase";

/**
 * Saves a lead at the end of the intake chat and emails the handoff. Code
 * works out the fit from the saved answers, so the browser can't claim one.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  // Bots fill every field, including this hidden one.
  if (typeof body.website === "string" && body.website) return NextResponse.json({ ok: true });

  const contact = validateContact(body);
  if ("error" in contact) return NextResponse.json(contact, { status: 400 });
  if (!allowDaily(`intake-lead:${clientIp(req)}`, 5)) {
    return NextResponse.json({ error: "We've already got your details today. Rafael will be in touch." }, { status: 429 });
  }

  const traceId = traceIdFrom(body.traceId);
  const fields = cleanFields(body.fields);
  const wantsHuman = body.wantsHuman === true;
  const lead: Lead = { traceId, contact, fields, fit: !wantsHuman && isFit(fields), wantsHuman, words: cleanWords(body.words) };

  const started = Date.now();
  const [saved, emailed] = await Promise.all([
    (async () => {
      try {
        const { error } = await getSupabase()
          .from("intake_leads")
          .insert({
            trace_id: traceId,
            name: contact.name,
            email: contact.email,
            org_type: fields.orgType ?? null,
            role: fields.role ?? null,
            // Column names are from the first version of the chat; see Fields in lib/intake/flow.ts.
            ai_stage: fields.need ?? null,
            worry: fields.blocker ?? null,
            worry_note: fields.blockerNote ?? null,
            team_size: fields.teamSize ?? null,
            leader_in_room: fields.decisionMaker ?? null,
            timing: fields.timing ?? null,
            fit: lead.fit,
            wants_human: wantsHuman,
            their_words: lead.words || null,
            prompt_version: PROMPT_VERSION,
          });
        if (error) throw error;
        return true;
      } catch (err) {
        console.error("Intake lead could not be saved", err);
        return false;
      }
    })(),
    sendLeadAlert(lead),
  ]);

  // Saved or emailed: either one is enough not to lose the lead.
  if (!saved && !emailed) {
    await logEvent({ traceId, step: "save lead", status: "failed", error: "Lead was neither saved nor emailed", latencyMs: Date.now() - started });
    return NextResponse.json({ error: "We couldn't send your details just now. Please try again in a few minutes, or email hello@growdaily.ai." }, { status: 503 });
  }
  await logEvent({ traceId, step: "save lead", status: saved && emailed ? "ok" : "failed", error: saved ? (emailed ? undefined : "Lead saved but the email alert failed") : "Lead emailed but not saved", latencyMs: Date.now() - started });
  return NextResponse.json({ ok: true, fit: lead.fit });
}
