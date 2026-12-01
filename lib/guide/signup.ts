/**
 * Sign-up for the free AI policy starter guide: checks the form, and builds
 * the email that sends the reader their copy.
 */
import { SITE_URL } from "../seo";

export const GUIDE_PAGE = "/free-ai-policy-guide";
export const GUIDE_READ = "/free-ai-policy-guide/guide";
export const GUIDE_TITLE = "Your First AI Policy: A Free Starter Guide";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

export type GuideSignup = { name: string; email: string; organization: string };

export function validateGuideSignup(body: Record<string, unknown>): GuideSignup | { error: string } {
  const name = clean(body.name, 100);
  const email = clean(body.email, 200).toLowerCase();
  const organization = clean(body.organization, 120);
  if (!name) return { error: "Add your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email address." };
  if (!organization) return { error: "Add your organization's name." };
  return { name, email, organization };
}

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The email that sends the reader a link to their guide. */
export function guideCopyEmail(name: string) {
  const first = name.split(" ")[0] || name;
  const link = `${SITE_URL}${GUIDE_READ}`;
  const start = `${SITE_URL}/start`;
  const subject = `Your free guide: ${GUIDE_TITLE.split(": ")[0]}`;
  const text = [
    `Hi ${first},`,
    "",
    "Thanks for downloading the AI policy starter guide. Here's your copy:",
    link,
    "",
    "It walks you through four steps: list the AI your team already uses, sort your tools and information, fill in a one-page policy, and roll it out so people follow it.",
    "",
    `If you'd like a hand putting it in place, tell us a little about your organization here: ${start}`,
    "",
    "Rafael",
    "GrowDaily",
  ].join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.55;color:#1d2433;max-width:560px">
<p style="margin:0 0 12px">Hi ${esc(first)},</p>
<p style="margin:0 0 16px">Thanks for downloading the AI policy starter guide. Here's your copy:</p>
<p style="margin:0 0 20px"><a href="${link}" style="display:inline-block;background:#f2b54b;color:#2a1c05;font-weight:700;padding:12px 20px;border-radius:10px;text-decoration:none">Open your guide</a></p>
<p style="margin:0 0 16px">It walks you through four steps: list the AI your team already uses, sort your tools and information, fill in a one-page policy, and roll it out so people follow it.</p>
<p style="margin:0 0 16px">If you'd like a hand putting it in place, <a href="${start}">tell us a little about your organization</a>.</p>
<p style="margin:0">Rafael<br>GrowDaily</p>
</div>`;
  return { subject, text, html };
}

/**
 * Sends the reader their copy. Only works once a verified sender is set
 * (INQUIRY_FROM): Resend's starter sender can only email the account owner.
 * Returns false, never throws.
 */
export async function sendGuideCopy(signup: GuideSignup): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM;
  if (!key || !from) return false;
  const { subject, text, html } = guideCopyEmail(signup.name);
  try {
    const res = await fetch(process.env.RESEND_API_URL ?? "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [signup.email], reply_to: process.env.INQUIRY_EMAIL?.split(",")[0]?.trim() || undefined, subject, text, html }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return true;
  } catch (err) {
    console.error("Guide copy email failed", err);
    return false;
  }
}
