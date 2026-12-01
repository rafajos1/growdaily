-- Intake chat on /start, and the run log the agent monitor reads.
-- Run once in Supabase: SQL Editor → New query → paste → Run. Safe to re-run.
-- Like build_inquiries, the website can only add rows. Nothing here can be
-- read, changed or deleted from the browser; you read it in the Supabase dashboard.

-- 1. Leads: one row per person who leaves their details at the end of a chat.
create table if not exists public.intake_leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  trace_id text not null check (length(trace_id) <= 40),
  name text not null check (length(name) between 1 and 100),
  email text not null check (length(email) between 3 and 200),
  org_type text check (length(org_type) <= 40),
  role text check (length(role) <= 120),
  ai_stage text check (length(ai_stage) <= 40),
  worry text check (length(worry) <= 40),
  worry_note text check (length(worry_note) <= 200),
  team_size text check (length(team_size) <= 20),
  leader_in_room boolean,
  timing text check (length(timing) <= 40),
  fit boolean not null default false,
  wants_human boolean not null default false,
  their_words text check (length(their_words) <= 4000),
  prompt_version text check (length(prompt_version) <= 40)
);
alter table public.intake_leads enable row level security;
drop policy if exists "Anyone can leave their details" on public.intake_leads;
create policy "Anyone can leave their details" on public.intake_leads for insert to anon, authenticated with check (true);

-- 2. Run log: one row per model call or saved lead, for every agent.
--    No message text is stored here, only how the run went.
create table if not exists public.agent_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  trace_id text not null check (length(trace_id) <= 40),
  agent text not null check (length(agent) <= 60),
  step text not null check (length(step) <= 60),
  status text not null check (status in ('ok', 'failed')),
  error text check (length(error) <= 300),
  latency_ms integer check (latency_ms >= 0),
  prompt_version text check (length(prompt_version) <= 40),
  model text check (length(model) <= 80),
  input_tokens integer check (input_tokens >= 0),
  output_tokens integer check (output_tokens >= 0)
);
create index if not exists agent_events_created_at on public.agent_events (created_at desc);
alter table public.agent_events enable row level security;
drop policy if exists "The website can log a run" on public.agent_events;
create policy "The website can log a run" on public.agent_events for insert to anon, authenticated with check (true);

-- 3. Chat turns: what the visitor typed and what the assistant replied, so you
--    can read a sample each week and turn failures into test cases.
create table if not exists public.intake_turns (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  trace_id text not null check (length(trace_id) <= 40),
  turn integer not null check (turn between 1 and 99),
  step text not null check (length(step) <= 60),
  visitor_text text not null check (length(visitor_text) <= 600),
  reply text not null check (length(reply) <= 1200),
  prompt_version text check (length(prompt_version) <= 40)
);
create index if not exists intake_turns_created_at on public.intake_turns (created_at desc);
alter table public.intake_turns enable row level security;
drop policy if exists "The website can log a turn" on public.intake_turns;
create policy "The website can log a turn" on public.intake_turns for insert to anon, authenticated with check (true);

-- Retention: chat turns are kept for 90 days. Run this monthly, or schedule it
-- with pg_cron if your project has it enabled:
--   delete from public.intake_turns where created_at < now() - interval '90 days';
