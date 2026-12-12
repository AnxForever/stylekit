-- Only the dedicated analytics database uses these rolling dashboard windows.
-- Keep exact per-browser counts over the whole period, not sums of daily UV.
revoke all on function private.admin_analytics_style_insights(timestamptz, timestamptz)
  from public, stylekit_analytics_runtime;

create materialized view if not exists private.style_insight_windows as
select days, now() as as_of,
  private.admin_analytics_style_insights(now() - days * interval '24 hours', now()) as report
from (values (7), (30), (90)) as windows(days);

create unique index if not exists style_insight_windows_days
  on private.style_insight_windows(days);
revoke all on private.style_insight_windows from public, stylekit_analytics_runtime;

-- The returned range and generatedAt must identify the actual source snapshot.
-- Historical, custom and short windows continue to use the exact calculation.
create or replace function public.admin_analytics_style_insights(
  p_start timestamptz, p_end timestamptz
)
returns jsonb
language plpgsql stable security definer
set search_path = pg_catalog, pg_temp
as $$
declare
  result jsonb;
begin
  if p_end between now() - interval '1 minute' and now() + interval '1 minute' then
    select report into result from private.style_insight_windows
    where p_end - p_start = days * interval '24 hours'
      and as_of between p_end - interval '20 minutes' and p_end;
    if found then return result; end if;
  end if;
  return private.admin_analytics_style_insights(p_start, p_end);
end;
$$;

revoke all on function public.admin_analytics_style_insights(timestamptz, timestamptz) from public;
grant execute on function public.admin_analytics_style_insights(timestamptz, timestamptz) to stylekit_analytics_runtime;
