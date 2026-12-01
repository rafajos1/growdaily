/**
 * The three follow-up emails a guide reader gets on days 3, 7 and 14.
 *
 * They're scheduled with Resend at sign-up, so there's no daily job and no
 * table to read. Each email carries a signed link that cancels the ones still
 * waiting: day 3's link cancels days 7 and 14, day 7's cancels day 14. That's
 * why they're scheduled last-first, so each one knows the ids that follow it.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE_URL } from "../seo";
import { GUIDE_PAGE, GUIDE_READ, type GuideSignup } from "./signup";

const RESEND = "https://api.resend.com/emails";
const DAY_MS = 24 * 60 * 60 * 1000;
const ID_RE = /^[0-9a-f-]{8,64}$/i;

export type FollowUp = { day: number; subject: string; paragraphs: string[] };

export const FOLLOW_UPS: FollowUp[] = [
  {
    day: 3,
    subject: "The first step most teams skip",
    paragraphs: [
      `The fastest way to start your AI policy is a list, not rules. This week, ask your team one question: "Which AI tools do you use for work, and what for? No wrong answers." Then put the answers in the AI register from Step 1 of the guide.`,
      `Most teams find two or three tools they didn't know about. That's normal, and it's why the list comes first. The guide is here anytime: ${SITE_URL}${GUIDE_READ}`,
    ],
  },
  {
    day: 7,
    subject: "The mistake I see most often",
    paragraphs: [
      "The gap I see most is work information going into free, personal AI accounts. Nothing protects what goes in there the way a business agreement does. Moving that work to a business or team plan, with training on your data turned off, is the quickest win in the guide.",
      "Once your policy is drafted, try the two-minute pulse check in Step 4. The first statement your team scores 3 or lower shows you where to focus.",
    ],
  },
  {
    day: 14,
    subject: "Want a second pair of eyes on your policy?",
    paragraphs: [
      "By now you may have a first draft of your AI policy, or it may still be on your list. Either is fine.",
      `If it would help, I'll look it over with you on a free 20-minute call. We'll make sure it fits the tools your team actually uses and plan the rollout. Tell me a little about your organization here: ${SITE_URL}/start`,
    ],
  },
];

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Escapes text and turns this site's own links into short, clickable labels. */
const linkify = (t: string) =>
  esc(t).replace(new RegExp(`${SITE_URL.replace(/[.]/g, "\\.")}(/[\\w/-]*)`, "g"), (url, path) => `<a href="${url}">${esc(`growdaily.ai${path}`)}</a>`);

const secret = () => createHmac("sha256", process.env.RESEND_API_KEY ?? "").update("guide-unsubscribe").digest();

/** Signs an unsubscribe request, so a link can only cancel the emails it came with. */
export function unsubscribeToken(email: string, ids: string[]): string {
  return createHmac("sha256", secret()).update(`${email.toLowerCase()}|${ids.join(",")}`).digest("base64url");
}

export function checkUnsubscribe(email: string, ids: string[], token: string): boolean {
  if (!process.env.RESEND_API_KEY || !email || !token || ids.some((id) => !ID_RE.test(id))) return false;
  const want = Buffer.from(unsubscribeToken(email, ids));
  const got = Buffer.from(token);
  return want.length === got.length && timingSafeEqual(want, got);
}

/** The page link (people) and the one-click link (mail apps) for one email. */
export function unsubscribeLinks(email: string, laterIds: string[]) {
  const q = new URLSearchParams({ e: email, ids: laterIds.join(","), t: unsubscribeToken(email, laterIds) }).toString();
  return { page: `${SITE_URL}${GUIDE_PAGE}/unsubscribe?${q}`, oneClick: `${SITE_URL}/api/guide/unsubscribe?${q}` };
}

export function followUpEmail(f: FollowUp, name: string, unsubscribe: string) {
  const first = name.split(" ")[0] || name;
  const postal = process.env.MAIL_POSTAL_ADDRESS?.trim();
  const footer = "You're getting this because you downloaded GrowDaily's free AI policy starter guide.";
  const text = [`Hi ${first},`, "", ...f.paragraphs.flatMap((p) => [p, ""]), "Rafael", "", "--", footer, `Stop these emails: ${unsubscribe}`, ...(postal ? [postal] : [])].join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.55;color:#1d2433;max-width:560px">
<p style="margin:0 0 12px">Hi ${esc(first)},</p>
${f.paragraphs.map((p) => `<p style="margin:0 0 16px">${linkify(p)}</p>`).join("\n")}
<p style="margin:0 0 28px">Rafael</p>
<p style="margin:0;font-size:12px;color:#6b7280">${esc(footer)} <a href="${esc(unsubscribe)}" style="color:#6b7280">Stop these emails</a>.${postal ? `<br>${esc(postal)}` : ""}</p>
</div>`;
  return { subject: f.subject, text, html };
}

/**
 * Schedules days 14, 7 and 3, in that order. Only runs once a verified sender
 * is set (INQUIRY_FROM). Returns how many were scheduled; never throws.
 */
export async function scheduleGuideFollowUps(signup: GuideSignup, now = Date.now()): Promise<number> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM;
  if (!key || !from) return 0;
  const replyTo = process.env.INQUIRY_EMAIL?.split(",")[0]?.trim() || undefined;
  const later: string[] = [];
  for (const f of [...FOLLOW_UPS].sort((a, b) => b.day - a.day)) {
    const links = unsubscribeLinks(signup.email, later);
    const { subject, text, html } = followUpEmail(f, signup.name, links.page);
    try {
      const res = await fetch(process.env.RESEND_API_URL ?? RESEND, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [signup.email],
          reply_to: replyTo,
          subject,
          text,
          html,
          scheduled_at: new Date(now + f.day * DAY_MS).toISOString(),
          headers: { "List-Unsubscribe": `<${links.oneClick}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
      const { id } = (await res.json()) as { id?: string };
      if (id && ID_RE.test(id)) later.unshift(id);
    } catch (err) {
      console.error(`Guide follow-up for day ${f.day} could not be scheduled`, err);
    }
  }
  return later.length;
}

/** Cancels the scheduled follow-ups a signed link names. Returns how many were cancelled. */
export async function cancelFollowUps(ids: string[]): Promise<number> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return 0;
  const base = process.env.RESEND_API_URL ?? RESEND;
  const done = await Promise.all(
    ids.map(async (id) => {
      try {
        const res = await fetch(`${base}/${encodeURIComponent(id)}/cancel`, { method: "POST", headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(8000) });
        // Already sent or already cancelled both mean there's nothing left to stop.
        if (!res.ok) console.error(`Cancelling follow-up ${id}: Resend ${res.status}`);
        return res.ok;
      } catch (err) {
        console.error(`Cancelling follow-up ${id} failed`, err);
        return false;
      }
    }),
  );
  return done.filter(Boolean).length;
}
