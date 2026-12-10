-- Opt-in public directory of campaigns. Unlisted (link-only) remains the default.
alter table campaigns add column is_public boolean not null default false;
create index campaigns_public_idx on campaigns (created_at desc) where is_public;
update campaigns set is_public = true where slug = 'maria';
