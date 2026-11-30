import { NextResponse } from "next/server";
import { PROMPT_VERSION } from "../../../../lib/intake/config";
import { allowDaily, clientIp } from "../../../../lib/rateLimit";
import { getSupabase } from "../../../../lib/supabase";

export const dynamic = "force-dynamic";

const TABLES = ["intake_leads", "agent_events", "intake_turns"] as const;

/**
 * Setup check for the intake chat: are its three Supabase tables there, and are
 * the AI and email settings present? Reports yes/no only, never keys or
 * addresses. Open /api/intake/status in a browser.
 */
export async function GET(req: Request) {
  if (!allowDaily(`intake-status:${clientIp(req)}`, 30)) return NextResponse.json({ error: "Try again tomorrow." }, { status: 429 });

  const database: Record<string, string> = {};
  for (const table of TABLES) {
    try {
      // The website may only add rows, so an empty read is the expected answer when the table exists.
      const { error } = await getSupabase().from(table).select("id").limit(0);
      database[table] = !error ? "ok" : error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message) ? "missing: run supabase/intake.sql" : `error: ${[error.code, error.message].filter(Boolean).join(" ").slice(0, 160)}`;
    } catch (err) {
      database[table] = `not configured: ${err instanceof Error ? err.message : "unknown"}`;
    }
  }

  return NextResponse.json({
    database,
    assistant: { ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY ? "set" : "missing: the chat falls back to the plain form", INTAKE_MODEL: process.env.INTAKE_MODEL ? "set" : "not set: using the site's default model", promptVersion: PROMPT_VERSION },
    email: { RESEND_API_KEY: process.env.RESEND_API_KEY ? "set" : "missing", INQUIRY_EMAIL: process.env.INQUIRY_EMAIL ? "set" : "missing" },
  });
}
