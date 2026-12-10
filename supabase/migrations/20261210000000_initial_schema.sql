create table campanas (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  owner uuid not null default auth.uid() references auth.users,
  nombre_pila text not null,
  hospital text not null,
  tipo_sangre text,
  meta int not null check (meta > 0),
  fecha_limite date,
  created_at timestamptz default now()
);
create table compromisos (
  id uuid primary key default gen_random_uuid(),
  campana_id uuid not null references campanas on delete cascade,
  nombre_pila text not null,
  estado text not null default 'comprometido' check (estado in ('comprometido','dono')),
  created_at timestamptz default now()
);
create table contactos (
  compromiso_id uuid primary key references compromisos on delete cascade,
  telefono text not null
);
alter table campanas enable row level security;
alter table compromisos enable row level security;
alter table contactos enable row level security;
create policy "ver campanas" on campanas for select using (true);
create policy "crear campana" on campanas for insert with check (auth.uid() = owner);
create policy "borrar campana" on campanas for delete using (auth.uid() = owner);
create policy "ver compromisos" on compromisos for select using (true);
create policy "comprometerse" on compromisos for insert with check (estado = 'comprometido');
create policy "familia marca dono" on compromisos for update using (exists (select 1 from campanas c where c.id = campana_id and c.owner = auth.uid()));
create policy "familia borra compromiso" on compromisos for delete using (exists (select 1 from campanas c where c.id = campana_id and c.owner = auth.uid()));
create policy "dejar contacto" on contactos for insert with check (true);
create policy "familia ve contactos" on contactos for select using (exists (select 1 from compromisos p join campanas c on c.id = p.campana_id where p.id = compromiso_id and c.owner = auth.uid()));
grant select, insert on campanas, compromisos to anon, authenticated;
grant update, delete on compromisos to authenticated;
grant delete on campanas to authenticated;
grant insert on contactos to anon, authenticated;
grant select on contactos to authenticated;
alter publication supabase_realtime add table compromisos;
-- Función 4 (verificación con visión)
alter table compromisos add column verificado_ia boolean not null default false;
