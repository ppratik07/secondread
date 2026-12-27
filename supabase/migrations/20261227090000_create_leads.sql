create table public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null
    check (length(email) <= 254 and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  source text not null
    check (source in (
      'nav', 'hero', 'sample_scorecard', 'final_cta',
      'pricing_scorecard', 'pricing_full_audit', 'pricing_monitor'
    )),
  tier text
    check (tier in ('Scorecard', 'Full Audit', 'Monitor'))
);

comment on table public.leads is 'Landing page signups. The public site can insert and nothing else.';

alter table public.leads enable row level security;

-- Privileges: strip every default grant, then allow inserting these three columns only.
-- id and created_at stay out of reach, so a visitor cannot forge a timestamp.
revoke all on table public.leads from anon, authenticated;
grant insert (email, source, tier) on table public.leads to anon;

-- Row level security: insert is the only policy. With no select, update or delete
-- policy, those are denied even if a grant were added by mistake.
create policy "Anyone can create a lead"
  on public.leads
  for insert
  to anon
  with check (
    length(email) <= 254
    and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'
  );
