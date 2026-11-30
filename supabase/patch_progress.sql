-- Progresso item a item (30/nov/2026). Cada resposta, conceito do caderno, dia do plano etc. = 1 linha.
-- O servidor só aceita a versão mais nova de cada linha (coluna ts).
create table if not exists public.user_state_backup_20261130 as select * from public.user_state;
alter table public.user_state_backup_20261130 enable row level security;

create table if not exists public.progress_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, k text not null, val jsonb, ts bigint not null,
  del boolean not null default false, updated_at timestamptz not null default now(),
  primary key (user_id, kind, k));
alter table public.progress_items enable row level security;
drop policy if exists "itens proprios" on public.progress_items;
create policy "itens proprios" on public.progress_items for select using (auth.uid() = user_id);
grant select on public.progress_items to authenticated;

create or replace function public.save_items(items jsonb) returns int language plpgsql security definer set search_path = public as $$
declare n int; uid uuid := auth.uid();
begin
  if uid is null then raise exception 'login'; end if;
  if jsonb_typeof(items) <> 'array' or jsonb_array_length(items) > 2000 then raise exception 'lote invalido'; end if;
  insert into progress_items(user_id, kind, k, val, ts, del, updated_at)
  select distinct on (x->>'kind', x->>'k') uid, left(x->>'kind', 20), left(x->>'k', 200), x->'val', (x->>'ts')::bigint, coalesce((x->>'del')::boolean, false), now()
  from jsonb_array_elements(items) x
  where x->>'kind' is not null and x->>'k' is not null and x->>'ts' is not null
  order by x->>'kind', x->>'k', (x->>'ts')::bigint desc
  on conflict (user_id, kind, k) do update set val = excluded.val, ts = excluded.ts, del = excluded.del, updated_at = now()
  where progress_items.ts < excluded.ts;
  get diagnostics n = row_count; return n;
end $$;
revoke all on function public.save_items(jsonb) from public, anon;
grant execute on function public.save_items(jsonb) to authenticated;
