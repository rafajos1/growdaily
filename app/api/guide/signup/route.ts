import { NextResponse } from "next/server";
import { ORG_TYPES, type IdeaInput } from "../../../../lib/build/idea";
import { sendInquiryAlert } from "../../../../lib/build/notify";
import { scheduleGuideFollowUps } from "../../../../lib/guide/followups";
import { GUIDE_PAGE, sendGuideCopy, validateGuideSignup } from "../../../../lib/guide/signup";
import { allowDaily, clientIp } from "../../../../lib/rateLimit";
import { getSupabase } from "../../../../lib/supabase";

/**
 * Sign-up for the free AI policy starter guide. Saved with the other
 * inquiries and emailed to Rafael, like a kit sign-up, so the lead is never
 * lost; the reader also gets an email with a link to their guide, and three
 * short follow-ups are scheduled for days 3, 7 and 14.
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

  const signup = validateGuideSignup(body);
  if ("error" in signup) return NextResponse.json(signup, { status: 400 });
  if (!allowDaily(`guide:${clientIp(req)}`, 10)) return NextResponse.json({ error: "Too many sign-ups from here today. Please try again tomorrow." }, { status: 429 });

  const orgType = ORG_TYPES.find((t) => t === body.orgType) ?? "Something else";
  const input: IdeaInput = { name: signup.name, email: signup.email, orgType, interest: "AI governance", idea: `Downloaded the free AI policy starter guide.\nOrganization: ${signup.organization}.` };
  const [saved, emailed] = await Promise.all([
    (async () => {
      try {
        const { error } = await getSupabase().from("build_inquiries").insert({ name: signup.name, email: signup.email, org_type: orgType, interest: input.interest, idea: input.idea, sketch: null, page: GUIDE_PAGE });
        if (error) throw error;
        return true;
      } catch (err) {
        console.error("Guide sign-up could not be saved", err);
        return false;
      }
    })(),
    sendInquiryAlert(input, null, GUIDE_PAGE),
    sendGuideCopy(signup),
    scheduleGuideFollowUps(signup),
  ]);
  if (!saved && !emailed) return NextResponse.json({ error: "We couldn't sign you up just now. Please try again in a few minutes." }, { status: 503 });
  return NextResponse.json({ ok: true });
}
