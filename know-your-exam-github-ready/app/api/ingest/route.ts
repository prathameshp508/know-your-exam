import { NextResponse } from "next/server"
import { validateBatch, type IngestQuestion } from "../../../lib/validation"

export async function POST(request: Request) {
  try {
    const body = await request.json() as { questions?: IngestQuestion[] }
    if (!Array.isArray(body.questions)) {
      return NextResponse.json({ok:false, error:"questions must be an array"}, {status:400})
    }
    const result = validateBatch(body.questions)
    if (!result.valid) {
      return NextResponse.json({ok:false, status:"rejected", ...result}, {status:422})
    }
    return NextResponse.json({
      ok:true,
      status:"validated",
      imported_count: body.questions.length,
      warnings: result.warnings,
      message:"Batch passed validation. Connect the Supabase service layer to persist it."
    })
  } catch {
    return NextResponse.json({ok:false,error:"Invalid JSON payload"}, {status:400})
  }
}
