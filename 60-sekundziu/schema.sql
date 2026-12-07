-- RVPL 60 sekundžių iššūkis: bendro čempionato lentelė
-- Supabase SQL Editor: įklijuok visą failą ir paleisk.

create table if not exists public.rvpl_championship_scores (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(display_name) between 2 and 30),
  department text not null check (char_length(department) between 2 and 80),
  score integer not null check (score between 0 and 100),
  correct_answers integer not null check (correct_answers between 0 and 10),
  elapsed_seconds integer not null check (elapsed_seconds between 0 and 600),
  created_at timestamptz not null default now()
);

-- Vienas rezultatas vienam vardui / slapyvardžiui tame pačiame skyriuje.
create unique index if not exists rvpl_one_entry_per_player
on public.rvpl_championship_scores (lower(display_name), lower(department));

alter table public.rvpl_championship_scores enable row level security;

drop policy if exists "Public can read championship scores" on public.rvpl_championship_scores;
create policy "Public can read championship scores"
on public.rvpl_championship_scores for select
to anon, authenticated using (true);

drop policy if exists "Public can submit championship scores" on public.rvpl_championship_scores;
create policy "Public can submit championship scores"
on public.rvpl_championship_scores for insert
to anon, authenticated with check (
  char_length(display_name) between 2 and 30
  and char_length(department) between 2 and 80
  and score between 0 and 100
  and correct_answers between 0 and 10
  and elapsed_seconds between 0 and 600
);

-- Sąmoningai nesuteikiamos UPDATE ir DELETE teisės viešiems lankytojams.
grant select, insert on public.rvpl_championship_scores to anon, authenticated;