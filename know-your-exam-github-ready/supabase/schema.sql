create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  exam_target text default 'CDS',
  exam_date date,
  study_minutes_per_day integer,
  current_level text,
  created_at timestamptz default now()
);

create table if not exists exams (
  id uuid primary key default gen_random_uuid(), code text unique not null, name text not null, status text default 'active'
);
create table if not exists subjects (
  id uuid primary key default gen_random_uuid(), exam_id uuid not null references exams(id) on delete cascade, name text not null, unique(exam_id,name)
);
create table if not exists topics (
  id uuid primary key default gen_random_uuid(), subject_id uuid not null references subjects(id) on delete cascade, name text not null, chapter text, unique(subject_id,name)
);
create table if not exists papers (
  id uuid primary key default gen_random_uuid(), exam_id uuid not null references exams(id) on delete cascade, subject_id uuid not null references subjects(id), year integer not null, paper_code text, source_url text, ingestion_status text default 'pending', unique(exam_id,subject_id,year,paper_code)
);
create table if not exists questions (
  id uuid primary key default gen_random_uuid(), paper_id uuid references papers(id) on delete set null, question_number integer not null, question_text text not null, correct_answer smallint, difficulty text, explanation text, has_diagram boolean default false, diagram_url text, generated boolean default false, quality_status text default 'needs_review', unique(paper_id,question_number)
);
create table if not exists question_options (
  id uuid primary key default gen_random_uuid(), question_id uuid not null references questions(id) on delete cascade, option_index smallint not null, option_text text not null, unique(question_id,option_index)
);
create table if not exists question_topics (
  question_id uuid references questions(id) on delete cascade, topic_id uuid references topics(id) on delete cascade, primary key(question_id,topic_id)
);
create table if not exists mock_attempts (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  subject text, difficulty text, question_count integer not null, score numeric(8,2) not null, accuracy numeric(6,3) not null, time_seconds integer, created_at timestamptz default now()
);
create table if not exists mock_responses (
  id uuid primary key default gen_random_uuid(), attempt_id uuid not null references mock_attempts(id) on delete cascade,
  question_id uuid not null references questions(id) on delete restrict, selected_option smallint, is_correct boolean, time_taken_seconds integer
);
create table if not exists topic_performance (
  user_id uuid references auth.users(id) on delete cascade, topic_id uuid references topics(id) on delete cascade,
  attempts integer default 0, correct integer default 0, accuracy numeric(6,3), last_reviewed_at timestamptz, primary key(user_id,topic_id)
);
create table if not exists study_plans (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, start_date date, end_date date, status text default 'active', created_at timestamptz default now()
);
create table if not exists study_plan_items (
  id uuid primary key default gen_random_uuid(), study_plan_id uuid not null references study_plans(id) on delete cascade,
  scheduled_date date not null, title text not null, minutes integer, topic_id uuid references topics(id) on delete set null, completed boolean default false
);

alter table profiles enable row level security;
alter table mock_attempts enable row level security;
alter table mock_responses enable row level security;
alter table topic_performance enable row level security;
alter table study_plans enable row level security;
alter table study_plan_items enable row level security;

create policy "profiles own row" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "attempts own rows" on mock_attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "responses own attempts" on mock_responses for all using (exists(select 1 from mock_attempts a where a.id=attempt_id and a.user_id=auth.uid())) with check (exists(select 1 from mock_attempts a where a.id=attempt_id and a.user_id=auth.uid()));
create policy "topic performance own rows" on topic_performance for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "study plans own rows" on study_plans for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "study plan items own rows" on study_plan_items for all using (exists(select 1 from study_plans p where p.id=study_plan_id and p.user_id=auth.uid())) with check (exists(select 1 from study_plans p where p.id=study_plan_id and p.user_id=auth.uid()));

insert into exams(code,name) values ('CDS','Combined Defence Services') on conflict (code) do nothing;
insert into subjects(exam_id,name) select id,'English' from exams where code='CDS' on conflict do nothing;
insert into subjects(exam_id,name) select id,'General Knowledge' from exams where code='CDS' on conflict do nothing;
insert into subjects(exam_id,name) select id,'Elementary Mathematics' from exams where code='CDS' on conflict do nothing;
