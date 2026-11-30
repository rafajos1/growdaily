# Agent monitor

A private page at **/admin/agents** that shows, for each GrowDaily agent: its last run, runs and failed runs over 24 hours and 7 days, a 7-day chart, its recent errors, and a red flag when it's failing or has missed a scheduled run.

## Setup (Vercel → growdaily → Settings → Environment Variables)

| Variable | What it is |
| --- | --- |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | The sign-in for /admin. Without both, /admin returns 404. Mark them Sensitive. |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API keys → `service_role`. Read on the server only, never sent to the browser. Needed because the site's public key can only add rows to `agent_events`, not read them. `SUPABASE_SECRET_KEY` also works. |

The `agent_events` table comes from `supabase/intake.sql`. Until the key is set and the table exists, the page shows clearly labelled sample data and says what's missing.

## How an agent reports a run

Write one row per step to `agent_events`, all sharing one `trace_id` for the run. The monitor counts a run as failed if any of its steps failed.

| Column | Value |
| --- | --- |
| `trace_id` | One id per run, up to 40 characters, e.g. `tr_` + 16 hex characters |
| `agent` | Exactly the name in `registry.ts`, e.g. `Gmail lead checker` |
| `step` | e.g. `run`, `reply`, `send` (up to 60 characters) |
| `status` | `ok` or `failed` |
| `error` | Short error message when failed (up to 300 characters). No personal data. |
| `latency_ms`, `model`, `input_tokens`, `output_tokens`, `prompt_version` | Optional |

Code inside the website can use `lib/intake/log.ts` as the pattern. An agent that runs elsewhere (a scheduled Claude routine) can insert with the site's public Supabase key, which may add rows but never read them:

```
POST {NEXT_PUBLIC_SUPABASE_URL}/rest/v1/agent_events
apikey: {NEXT_PUBLIC_SUPABASE_ANON_KEY}
Content-Type: application/json

{"trace_id":"tr_0123456789abcdef","agent":"Gmail lead checker","step":"run","status":"ok"}
```

A scheduled agent should log a row even when it finds nothing to do, so the monitor can tell "ran, nothing new" from "didn't run".

## Adding an agent

Add it to `AGENTS` in `registry.ts`. Give it `everyHours` (and optionally `graceHours`) if it runs on a schedule; leave them out if it only runs when someone uses it. An agent that logs under a name not in the list still gets a card, marked as unknown.
