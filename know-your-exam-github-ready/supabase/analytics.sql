-- Deterministic analytics functions for Know Your Exam.
-- Run after schema.sql in Supabase SQL editor.

create or replace function update_topic_performance(p_user_id uuid, p_topic_id uuid)
returns void language plpgsql security definer as $$
begin
  insert into topic_performance(user_id,topic_id,attempts,correct,accuracy,last_reviewed_at)
  select
    p_user_id,
    t.id,
    count(r.id)::int,
    coalesce(sum(case when r.is_correct then 1 else 0 end),0)::int,
    case when count(r.id)=0 then 0 else round((sum(case when r.is_correct then 1 else 0 end)::numeric / count(r.id)::numeric)*100,3) end,
    now()
  from topics t
  left join question_topics qt on qt.topic_id=t.id
  left join questions q on q.id=qt.question_id
  left join mock_responses r on r.question_id=q.id
  left join mock_attempts a on a.id=r.attempt_id and a.user_id=p_user_id
  where t.id=p_topic_id
  group by t.id
  on conflict(user_id,topic_id)
  do update set attempts=excluded.attempts,correct=excluded.correct,accuracy=excluded.accuracy,last_reviewed_at=excluded.last_reviewed_at;
end $$;

-- Recommended production score formula:
-- priority = weighted frequency + recency + trend + syllabus importance + student weakness.
-- Keep components stored separately for explainability.
