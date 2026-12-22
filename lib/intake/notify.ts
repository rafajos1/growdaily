/**
 * The handoff email for a new lead from the intake chat. It is written to
 * stand on its own: where things stand, the visitor's own words, what the
 * assistant did, and what to do next. Code fills every fact.
 */
import { usd } from "../offers";
import { RETAINERS } from "./config";
import { label, recommendedAction, type Contact, type Fields } from "./flow";

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const oneLine = (t: string, max: number) => t.replace(/[\r\n]+/g, " ").slice(0, max);

export interface Lead {
  traceId: string;
  contact: Contact;
  fields: Fields;
  fit: boolean;
  wantsHuman: boolean;
  words: string;
}

export function buildLeadEmail(lead: Lead) {
  const { contact, fields: f, fit, wantsHuman } = lead;
  const governance = f.need === "governance";
  const verdict = governance ? "AI governance question" : wantsHuman ? "asked for a person" : fit ? "good fit" : "not ready yet";
  const subject = oneLine(`New delivery lead (${verdict}): ${f.orgType ?? "Organization"} (${contact.name})`, 150);
  const state: [string, string][] = [
    ["Organization", f.orgType ?? "Not answered"],
    ["Role", f.role ?? "Not answered"],
    ["Trying to ship", label(f.need)],
    ["What's stuck", f.blockerNote ? `${label(f.blocker)}: ${f.blockerNote}` : label(f.blocker)],
    ["People on it", f.teamSize ?? "Not answered"],
    ["Decides on outside help", f.decisionMaker === undefined ? "Not answered" : f.decisionMaker ? "Yes" : "No"],
    ["Timing", label(f.timing)],
  ];
  const done = governance
    ? "The assistant stopped the delivery questions when they asked about AI policy or governance, and said you would reply personally."
    : wantsHuman
      ? "The assistant stopped asking questions when they asked for a person."
      : fit
        ? `The assistant told them the two ways you work (${RETAINERS.map((r) => `${r.name} ${r.from ? "from " : ""}${usd(r.fromUsd)} ${r.unit}`).join(", ")}) and offered a free 20-minute call.`
        : "The assistant pointed them to the Learn guides and did not quote a price.";
  const next = recommendedAction(fit, wantsHuman, f.need);

  const text = [
    `${contact.name} <${contact.email}> finished the intake chat.`,
    "",
    "Where things stand:",
    ...state.map(([k, v]) => `- ${k}: ${v}`),
    "",
    "In their own words:",
    lead.words || "(nothing typed)",
    "",
    `What the assistant did: ${done}`,
    `Recommended next step: ${next}`,
    "",
    `Trace ID: ${lead.traceId}`,
    "Reply to this email to answer them directly.",
  ].join("\n");

  const row = (k: string, v: string) => `<tr><td style="padding:4px 12px 4px 0;color:#667085;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#1d2433;max-width:560px">
<p style="margin:0 0 12px"><strong>${esc(contact.name)}</strong> (<a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>) finished the intake chat.</p>
<p style="margin:0 0 12px"><strong>Recommended next step:</strong> ${esc(next)}</p>
<table style="border-collapse:collapse;margin:0 0 16px">${state.map(([k, v]) => row(k, v)).join("")}</table>
<p style="margin:0 0 4px;color:#667085">In their own words</p>
<blockquote style="margin:0 0 16px;padding:12px 16px;background:#f4f6f8;border-radius:8px;white-space:pre-wrap">${lead.words ? esc(lead.words) : "<em>Nothing typed.</em>"}</blockquote>
<p style="margin:0 0 12px;color:#667085">${esc(done)}</p>
<p style="margin:0;color:#667085">Trace ID ${esc(lead.traceId)}. Reply to this email to answer them directly.</p>
</div>`;
  return { subject, text, html };
}

/** Sends the alert through Resend. Returns false (and logs) when it isn't set up or fails; never throws. */
export async function sendLeadAlert(lead: Lead): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_EMAIL;
  if (!key || !to) return false;
  const { subject, text, html } = buildLeadEmail(lead);
  try {
    const res = await fetch(process.env.RESEND_API_URL ?? "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM ?? "GrowDaily <onboarding@resend.dev>",
        to: to.split(",").map((t) => t.trim()).filter(Boolean),
        reply_to: lead.contact.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return true;
  } catch (err) {
    console.error("Intake lead email failed", err);
    return false;
  }
}
