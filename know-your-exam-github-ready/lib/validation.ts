export type IngestQuestion = {
  question_number: number
  question_text: string
  options: Record<string, string>
  correct_answer: string
  subject: string
  topic: string
  chapter?: string | null
  difficulty?: string | null
  has_diagram?: boolean
  diagram_description?: string | null
}

export type ValidationResult = {
  valid: boolean
  errors: string[]
  warnings: string[]
}

const allowedAnswers = new Set(["A","B","C","D"])
const allowedDifficulties = new Set(["Easy","Medium","Hard"])

export function validateQuestion(q: IngestQuestion): ValidationResult {
  const errors: string[] = []
  const warnings: string[] = []
  if (!Number.isInteger(q.question_number) || q.question_number <= 0) errors.push("question_number must be a positive integer")
  if (!q.question_text?.trim()) errors.push("question_text is required")
  const optionKeys = Object.keys(q.options ?? {}).sort()
  if (optionKeys.join(",") !== "A,B,C,D") errors.push("options must contain exactly A, B, C and D")
  for (const key of ["A","B","C","D"]) if (!q.options?.[key]?.trim()) errors.push(`option ${key} is empty`)
  if (!allowedAnswers.has(q.correct_answer)) errors.push("correct_answer must be A, B, C or D")
  if (!q.subject?.trim()) errors.push("subject is required")
  if (!q.topic?.trim()) errors.push("topic is required")
  if (q.difficulty && !allowedDifficulties.has(q.difficulty)) errors.push("difficulty must be Easy, Medium or Hard")
  if (q.has_diagram && !q.diagram_description?.trim()) warnings.push("diagram question is missing diagram_description")
  return {valid: errors.length === 0, errors, warnings}
}

export function validateBatch(rows: IngestQuestion[]) {
  const errors: string[] = []
  const warnings: string[] = []
  const seen = new Set<number>()
  rows.forEach((row, i) => {
    const result = validateQuestion(row)
    result.errors.forEach(e => errors.push(`Q${i+1}: ${e}`))
    result.warnings.forEach(w => warnings.push(`Q${i+1}: ${w}`))
    if (seen.has(row.question_number)) errors.push(`Duplicate question_number ${row.question_number}`)
    seen.add(row.question_number)
  })
  const max = rows.reduce((m,r)=>Math.max(m, r.question_number || 0),0)
  for(let n=1;n<=max;n++) if(!seen.has(n)) warnings.push(`Missing question number ${n}`)
  return {valid: errors.length===0, errors, warnings}
}
