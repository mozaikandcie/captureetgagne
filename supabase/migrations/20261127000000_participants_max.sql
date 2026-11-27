-- Nombre de participants limité par événement (20 par défaut).

alter table events
  add column max_participants smallint not null default 20 check (max_participants between 1 and 1000);

create function participants_before_insert() returns trigger language plpgsql security definer set search_path = public as $$
declare cap int; n int;
begin
  -- Verrou sur l'événement : deux inscriptions simultanées ne peuvent pas dépasser la limite.
  select max_participants into cap from events where id = new.event_id for update;
  select count(*) into n from participants where event_id = new.event_id;
  if n >= cap then
    raise exception 'Le concours est complet' using errcode = 'P0001', hint = 'event_full';
  end if;
  return new;
end $$;
create trigger participants_before_insert before insert on participants
  for each row execute function participants_before_insert();

-- Places restantes, lisibles avant connexion (écran d'inscription). Aucune donnée personnelle exposée.
create function places_left(p_event uuid) returns int
language sql stable security definer set search_path = public as $$
  select greatest(e.max_participants - (select count(*)::int from participants p where p.event_id = e.id), 0)
  from events e where e.id = p_event and e.status in ('live', 'closed');
$$;
grant execute on function places_left(uuid) to anon, authenticated;
