-- Rename schema to English. Policies, grants, FKs and the realtime publication follow renamed tables/columns.
alter table campanas rename to campaigns;
alter table campaigns rename column nombre_pila to first_name;
alter table campaigns rename column tipo_sangre to blood_type;
alter table campaigns rename column meta to goal;
alter table campaigns rename column fecha_limite to deadline;

alter table compromisos rename to pledges;
alter table pledges rename column campana_id to campaign_id;
alter table pledges rename column nombre_pila to first_name;
alter table pledges rename column estado to status;
alter table pledges rename column verificado_ia to ai_verified;

alter table contactos rename to contacts;
alter table contacts rename column compromiso_id to pledge_id;
alter table contacts rename column telefono to phone;

-- Status values: 'comprometido' -> 'pledged', 'dono' -> 'donated'.
drop policy "comprometerse" on pledges;
alter table pledges drop constraint compromisos_estado_check;
update pledges set status = case status when 'dono' then 'donated' else 'pledged' end;
alter table pledges alter column status set default 'pledged';
alter table pledges add constraint pledges_status_check check (status in ('pledged', 'donated'));

-- Recreate policies with English names.
alter policy "ver campanas" on campaigns rename to "campaigns are public";
alter policy "crear campana" on campaigns rename to "owner creates campaign";
alter policy "borrar campana" on campaigns rename to "owner deletes campaign";
alter policy "ver compromisos" on pledges rename to "pledges are public";
create policy "anyone pledges" on pledges for insert with check (status = 'pledged');
alter policy "familia marca dono" on pledges rename to "owner marks donated";
alter policy "familia borra compromiso" on pledges rename to "owner deletes pledge";
alter policy "dejar contacto" on contacts rename to "anyone leaves contact";
alter policy "familia ve contactos" on contacts rename to "owner reads contacts";
