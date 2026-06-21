-- Supabase SQL Editor에서 실행해주세요

-- 1. todos 테이블 생성
create table if not exists public.todos (
  id      integer primary key,
  title   text    not null,
  day     text    not null,
  "time"  text    not null default '00:00',
  owner   text    not null default '',
  pri     text    not null default '일반',
  "group" text    not null default '전체',
  done    boolean not null default false,
  note    text    not null default ''
);

-- 2. Row Level Security 활성화 (읽기/쓰기 모두 공개 허용)
alter table public.todos enable row level security;

create policy "allow_all" on public.todos
  for all using (true) with check (true);

-- 3. Realtime 활성화 (팀원 간 실시간 동기화)
alter publication supabase_realtime add table public.todos;
