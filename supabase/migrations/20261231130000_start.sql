-- Szaszki Master: profile, postęp i stoły online. Gracz widzi i zmienia tylko swoje; przebieg partii pilnuje wyzwalacz, nie przeglądarka.
create schema if not exists prywatne;
revoke all on schema prywatne from public;

create table public.profile (
  id uuid primary key references auth.users (id) on delete cascade,
  imie text not null check (imie = btrim(imie) and char_length(imie) between 2 and 20 and imie !~ '[<>&"[:cntrl:]]'),
  od timestamptz not null default now()
);

-- postęp gracza: jeden spakowany dokument (c = czas zapisu, n = urządzenie, z = dane)
create table public.postep (
  id uuid primary key references auth.users (id) on delete cascade,
  c bigint not null,
  n text not null check (char_length(n) <= 20),
  z text not null check (char_length(z) <= 800000)
);

-- t = kiedy powstał stół, k = ostatni ruch albo znak życia, w/b = gracze, ru = ruchy, cz = zegary w ms, rem = kto proponuje remis
create table public.partie (
  id uuid primary key default gen_random_uuid(),
  t bigint not null, k bigint not null,
  st text not null check (st in ('czeka', 'gra', 'koniec')),
  w uuid references auth.users (id) on delete set null,
  b uuid references auth.users (id) on delete set null,
  tc text not null check (tc in ('0', '600+0', '900+10', '1800+0')),
  ru text not null default '' check (char_length(ru) <= 6000),
  cz jsonb,
  rem text check (rem in ('w', 'b')),
  wyn text check (wyn in ('w', 'b')),
  jak text check (char_length(jak) <= 60)
);
create index partie_st on public.partie (st, k);
create index partie_w on public.partie (w);
create index partie_b on public.partie (b);

create function public.teraz() returns bigint language sql volatile set search_path = '' as
$$ select (extract(epoch from clock_timestamp()) * 1000)::bigint $$;

-- nowy stół: siada przy nim tylko ten, kto go stawia; jeden wolny stół na osobę; przy okazji znikają stare
create function prywatne.partia_nowa() returns trigger language plpgsql security definer set search_path = '' as $$
declare ja uuid := auth.uid(); s bigint;
begin
  if ja is null or not coalesce((new.w = ja and new.b is null) or (new.b = ja and new.w is null), false) then
    raise exception 'Nie możesz postawić takiego stołu.' using errcode = '42501';
  end if;
  new.t := public.teraz(); new.k := new.t; new.st := 'czeka'; new.ru := ''; new.rem := null; new.wyn := null; new.jak := null;
  s := split_part(new.tc, '+', 1)::bigint * 1000;
  new.cz := case when s > 0 then jsonb_build_object('w', s, 'b', s) end;
  delete from public.partie p where p.st = 'czeka' and (p.w = ja or p.b = ja);
  delete from public.partie p where (p.st = 'czeka' and p.k < new.t - 7 * 86400000::bigint) or (p.st = 'koniec' and p.k < new.t - 30 * 86400000::bigint);
  return new;
end $$;

create function prywatne.partia_zmiana() returns trigger language plpgsql security definer set search_path = '' as $$
declare ja uuid := auth.uid(); tr bigint := public.teraz(); kol text; na text; n int; zeg numeric; ost text;
begin
  if pg_trigger_depth() > 1 then return new; end if; -- usunięte konto zwalnia miejsce
  if ja is null then raise exception 'Zaloguj się.' using errcode = '42501'; end if;
  if old.st = 'koniec' then raise exception 'Ta partia jest skończona.' using errcode = 'P0001'; end if;
  new.id := old.id; new.t := old.t; new.tc := old.tc;

  if old.st = 'czeka' then
    if new.st = 'gra' and coalesce((old.w is null and new.w = ja and new.b = old.b and old.b <> ja) or (old.b is null and new.b = ja and new.w = old.w and old.w <> ja), false) then
      new.ru := ''; new.cz := old.cz; new.rem := null; new.wyn := null; new.jak := null; new.k := tr;
      return new;
    elsif new.st = 'czeka' and coalesce(old.w, old.b) = ja then
      old.k := tr; return old; -- nadal czekam przy stole
    end if;
    raise exception 'Nie możesz tu usiąść.' using errcode = '42501';
  end if;

  new.w := old.w; new.b := old.b;
  kol := case when old.w = ja then 'w' when old.b = ja then 'b' end;
  if kol is null then raise exception 'To nie twoja partia.' using errcode = '42501'; end if;
  n := coalesce(array_length(string_to_array(nullif(old.ru, ''), ' '), 1), 0);
  na := case when n % 2 = 0 then 'w' else 'b' end;

  if new.ru is distinct from old.ru then -- ruch: tylko swój, tylko jeden, czas liczy serwer (do 0,7 s na łącze)
    ost := case when old.ru = '' then new.ru else substr(new.ru, char_length(old.ru) + 2) end;
    if na <> kol or ost !~ '^[a-h][1-8][a-h][1-8][qrbn]?$' or new.ru <> concat_ws(' ', nullif(old.ru, ''), ost) then
      raise exception 'Zły ruch.' using errcode = 'P0001';
    end if;
    new.cz := old.cz;
    if old.cz is not null then
      zeg := (old.cz ->> kol)::numeric;
      if n >= 2 then zeg := zeg - greatest(0, tr - old.k - 700); end if;
      if zeg < -2000 then raise exception 'Czas minął.' using errcode = 'P0001'; end if;
      new.cz := jsonb_set(old.cz, array[kol], to_jsonb(round(greatest(zeg, 0)) + coalesce(nullif(split_part(old.tc, '+', 2), '')::int, 0) * 1000));
    end if;
    new.k := tr; new.rem := null;
    if new.st = 'koniec' then
      if new.jak = 'mat' then new.wyn := kol;
      elsif new.jak in ('pat', 'za mało materiału do mata', 'trzykrotne powtórzenie pozycji', '50 ruchów bez bicia i ruchu pionem') then new.wyn := null;
      else raise exception 'Nieznany koniec partii.' using errcode = 'P0001'; end if;
    else new.st := 'gra'; new.wyn := null; new.jak := null; end if;
    return new;
  end if;

  new.cz := old.cz;
  if new.st = 'gra' then -- propozycja remisu albo odmowa
    if new.rem is not null and new.rem <> kol then raise exception 'Nie twoja propozycja.' using errcode = 'P0001'; end if;
    new.k := old.k; new.wyn := null; new.jak := null;
    return new;
  end if;

  if new.st = 'koniec' then
    if new.jak = 'poddanie' then new.wyn := case kol when 'w' then 'b' else 'w' end;
    elsif new.jak = 'przerwana' and n < 2 then new.wyn := null;
    elsif new.jak = 'za zgodą' and old.rem is not null and old.rem <> kol then new.wyn := null;
    elsif old.cz is not null and n >= 2 and (old.cz ->> na)::numeric - (tr - old.k) <= 0 and new.jak = 'koniec czasu' then new.wyn := case na when 'w' then 'b' else 'w' end;
    elsif old.cz is not null and n >= 2 and (old.cz ->> na)::numeric - (tr - old.k) <= 0 and new.jak = 'koniec czasu, rywal nie ma czym matować' and kol <> na then new.wyn := null;
    else raise exception 'Partia trwa dalej.' using errcode = 'P0001'; end if;
    new.k := tr; new.rem := null;
    return new;
  end if;
  raise exception 'Nie można.' using errcode = 'P0001';
end $$;

create trigger partia_nowa before insert on public.partie for each row execute function prywatne.partia_nowa();
create trigger partia_zmiana before update on public.partie for each row execute function prywatne.partia_zmiana();

-- usunięcie profilu: trwające partie poddane, postęp i konto znikają
create function public.usun_profil() returns void language plpgsql security definer set search_path = '' as $$
declare ja uuid := auth.uid();
begin
  if ja is null then raise exception 'Zaloguj się.' using errcode = '42501'; end if;
  update public.partie set st = 'koniec', jak = 'poddanie' where st = 'gra' and (w = ja or b = ja);
  delete from public.partie where st = 'czeka' and (w = ja or b = ja);
  delete from auth.users where id = ja;
end $$;

alter table public.profile enable row level security;
alter table public.postep enable row level security;
alter table public.partie enable row level security;

create policy "imiona widzą zalogowani" on public.profile for select to authenticated using (true);
create policy "swój profil: nowy" on public.profile for insert to authenticated with check (id = (select auth.uid()));
create policy "swój profil: zmiana" on public.profile for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "swój postęp" on public.postep for all to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "wolne stoły i swoje partie" on public.partie for select to authenticated using (st = 'czeka' or w = (select auth.uid()) or b = (select auth.uid()));
create policy "stawiam stół" on public.partie for insert to authenticated with check (w = (select auth.uid()) or b = (select auth.uid()));
create policy "siadam i gram" on public.partie for update to authenticated using (st = 'czeka' or w = (select auth.uid()) or b = (select auth.uid())) with check (w = (select auth.uid()) or b = (select auth.uid()));
create policy "zabieram stół" on public.partie for delete to authenticated using (st in ('czeka', 'koniec') and (w = (select auth.uid()) or b = (select auth.uid())));

revoke all on public.profile, public.postep, public.partie from anon, authenticated;
grant select, insert, update on public.profile to authenticated;
grant select, insert, update on public.postep to authenticated;
grant select, insert, update, delete on public.partie to authenticated;
revoke all on function public.teraz(), public.usun_profil() from public, anon;
grant execute on function public.teraz(), public.usun_profil() to authenticated;

alter publication supabase_realtime add table public.partie;
