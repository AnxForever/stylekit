alter table public.user_kits
  add column if not exists deleted_kit_ids text[] not null default '{}';
