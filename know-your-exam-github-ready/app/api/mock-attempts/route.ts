import { NextResponse } from 'next/server'
import { createClient } from '../../../lib/supabase/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  if (!supabase) return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 })
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await request.json()
  const { subject, difficulty, questionCount, score, accuracy, timeSeconds, responses } = body
  const { data: attempt, error } = await supabase.from('mock_attempts').insert({ user_id:user.id, subject:subject ?? null, difficulty:difficulty ?? null, question_count:questionCount, score, accuracy, time_seconds:timeSeconds ?? null }).select().single()
  if (error) return NextResponse.json({ error:error.message }, { status:400 })
  if (Array.isArray(responses) && responses.length) {
    const rows = responses.map((r:any)=>({ attempt_id:attempt.id, question_id:r.questionId, selected_option:r.selectedOption, is_correct:r.isCorrect, time_taken_seconds:r.timeTakenSeconds ?? null }))
    const responseInsert = await supabase.from('mock_responses').insert(rows)
    if (responseInsert.error) return NextResponse.json({ error:responseInsert.error.message }, { status:400 })
  }
  return NextResponse.json({ attempt })
}
