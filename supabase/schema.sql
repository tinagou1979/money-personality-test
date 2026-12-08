-- 金钱人格测试 · Supabase 数据库初始化
-- 在 Supabase 控制台 -> SQL Editor 中整段执行

create table if not exists public.codes (
  code text primary key,
  remaining integer not null default 3,
  label text,
  created_at timestamptz not null default now()
);

alter table public.codes enable row level security;

--  anonymous / authenticated 角色不能直接读写表，只能通过下面的 RPC 函数
revoke all on table public.codes from anon, authenticated;
grant select on table public.codes to service_role;

-- 校验密码：返回剩余次数；-1=密码不存在；-2=次数已用完
create or replace function public.validate_code(p_code text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_remaining integer;
begin
  select remaining into v_remaining
  from public.codes
  where code = upper(btrim(p_code));

  if not found then
    return -1;
  end if;

  if v_remaining <= 0 then
    return -2;
  end if;

  return v_remaining;
end;
$$;

-- 扣减一次测试机会：返回扣减后的剩余次数；-1=密码不存在；-2=次数已用完
create or replace function public.consume_code(p_code text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_remaining integer;
begin
  select remaining into v_remaining
  from public.codes
  where code = upper(btrim(p_code));

  if not found then
    return -1;
  end if;

  if v_remaining <= 0 then
    return -2;
  end if;

  update public.codes
  set remaining = remaining - 1
  where code = upper(btrim(p_code))
  returning remaining into v_remaining;

  return v_remaining;
end;
$$;

revoke all on function public.validate_code(text) from public;
revoke all on function public.consume_code(text) from public;
grant execute on function public.validate_code(text) to anon, authenticated, service_role;
grant execute on function public.consume_code(text) to anon, authenticated, service_role;

-- 演示密码：MONEY001 ~ MONEY010，每个 3 次
insert into public.codes (code, remaining, label)
select 'MONEY' || lpad(i::text, 3, '0'), 3, '演示密码'
from generate_series(1, 10) as i
on conflict (code) do nothing;
