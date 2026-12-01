import { NextResponse } from "next/server";
import { cancelFollowUps, checkUnsubscribe } from "../../../../lib/guide/followups";
import { GUIDE_PAGE } from "../../../../lib/guide/signup";

/**
 * Stops a reader's guide follow-ups. Two callers: the button on the
 * unsubscribe page (a form post, sent back to the page) and a mail app's
 * one-click unsubscribe (RFC 8058, details in the query string).
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  let params = url.searchParams;
  const type = req.headers.get("content-type") ?? "";
  const fromPage = type.includes("application/x-www-form-urlencoded") && !url.searchParams.has("t");
  if (fromPage) params = new URLSearchParams(await req.text());

  const email = params.get("e") ?? "";
  const ids = (params.get("ids") ?? "").split(",").filter(Boolean).slice(0, 3);
  const token = params.get("t") ?? "";
  if (!checkUnsubscribe(email, ids, token)) {
    return fromPage ? NextResponse.redirect(new URL(`${GUIDE_PAGE}/unsubscribe?error=1`, url), 303) : NextResponse.json({ error: "Invalid link." }, { status: 400 });
  }
  await cancelFollowUps(ids);
  return fromPage ? NextResponse.redirect(new URL(`${GUIDE_PAGE}/unsubscribe?done=1`, url), 303) : NextResponse.json({ ok: true });
}
