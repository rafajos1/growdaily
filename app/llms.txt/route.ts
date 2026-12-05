import { APPS } from "../apps";
import { AUDIENCES, SERVICE_PAGES } from "../build/content";
import { GUIDES, TOPICS, guidesIn } from "../../lib/learn";
import { SITE_URL } from "../../lib/seo";

export const dynamic = "force-static";

/** /llms.txt: a plain summary of the site for AI assistants and answer engines (llmstxt.org). */
export function GET() {
  const link = (title: string, path: string, note: string) => `- [${title}](${SITE_URL}${path}): ${note}`;
  const body = [
    "# GrowDaily",
    "",
    "> GrowDaily helps businesses and nonprofits use AI with confidence: practical AI governance (AI registers, AI policies, team training and leadership briefings), a free AI governance kit, plain-English guides, and AI training, consulting and guided builds.",
    "",
    ...TOPICS.flatMap((t) => [`## Guides: ${t.title}`, "", ...guidesIn(t.id).map((g) => link(g.title, `/learn/${g.slug}`, g.shortAnswer)), ""]),
    "## About",
    "",
    link("About GrowDaily", "/about", "Run by Rafael, who helps organizations govern and use AI with confidence: a former pastor of 14 years with extensive experience leading complex data platform projects, including enterprise AI."),
    "",
    "## Services",
    "",
    link("AI governance, training and consulting", "/build", "AI governance, team workshops, AI plans, guided builds and custom AI apps. Quoted up front."),
    ...SERVICE_PAGES.map((p) => link(p.h1, `/build/${p.slug}`, p.description)),
    ...AUDIENCES.map((a) => link(a.h1, `/build/${a.slug}`, a.description)),
    "",
    "## Free apps",
    "",
    ...APPS.filter((a) => a.href).map((a) => link(a.name, a.href!, `${a.tagline} ${a.ai}`)),
    "",
    "## Free tools for businesses",
    "",
    link("Free AI policy starter guide", "/free-ai-policy-guide", "A step-by-step guide to writing a first AI use policy: an AI register, green/yellow/red tool and data rules, a one-page policy template and a rollout plan. Free with sign-up."),
    link("Governwise: free AI governance kit", "/apps/governwise", "List the AI tools your team uses; each is rated approved, approved with limits or not allowed with reasons, and you get an AI register, a ready-to-adopt AI policy and a leadership summary."),
    link("Dashwise: free AI dashboard demo (beta)", "/apps/dashwise", "A sample café's sales and waste as interactive charts, plain-English insights on what changed, and answers to questions about the data."),
    link("Pilotwise: free AI pilot planner", "/apps/pilotwise", "Turn an AI use case into a pilot-to-production plan: readiness score, go/no-go exit criteria, agile phases, ROAM risks and an executive brief."),
    link("Culturewise: free AI culture check", "/apps/culturewise", "Rate each department on 12 statements to place it on a culture map (pace of change × trust and safety) and get the AI rollout style that fits each team, with its weakest area linked to ADKAR."),
    link("Cafewise: free coffee shop inventory app", "/apps/cafewise", "Quick stock counts, order lists from par levels, cost per drink and margin, a waste log and an AI ordering review."),
    link("Quotewise: free quote, estimate and invoice maker", "/apps/quotewise", "Describe a job and AI drafts the line items; print, save as PDF or email it, and turn it into an invoice."),
    link("Roomwise: free room booking for churches, offices and shared spaces", "/apps/roomwise", "A floor-plan map of your building, conflict-free bookings with weekly repeats, requests to confirm, and AI room search."),
    "",
    "## Optional",
    "",
    link("Faith: honest answers to questions about God", "/faith", "Ask questions about God, read common answers, and find a church nearby."),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
