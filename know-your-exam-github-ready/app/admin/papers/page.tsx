'use client'
import {useState} from "react"
export default function Papers(){
 const [name,setName]=useState(""); const [file,setFile]=useState<File|null>(null); const [result,setResult]=useState<string>("")
 async function ingest(){
  if(!file){setResult("Choose a JSON file first.");return}
  try{
   const payload=JSON.parse(await file.text())
   const res=await fetch("/api/ingest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({questions:payload})})
   const data=await res.json(); setResult(data.ok?`Validated ${data.imported_count} questions. ${data.warnings?.length||0} warnings.`:`Rejected: ${(data.errors||[]).join("; ")}`)
  }catch{setResult("Invalid JSON file.")}
 }
 return <main className="page"><div className="container"><div className="eyebrow">Admin · Paper ingestion</div><h1>Ingest structured paper data.</h1><p className="muted">Production pipeline: PDF → rendered page image → vision transcription → JSON → validation → PostgreSQL.</p>
 <div className="card" style={{marginTop:18}}><div className="grid grid2"><div><label className="muted">Paper name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="CDS 2024 · GK" style={{width:"100%",height:42,marginTop:6,border:"1px solid #d5dee8",borderRadius:8,padding:"0 10px"}}/></div><div><label className="muted">Structured JSON</label><input type="file" accept=".json" onChange={e=>setFile(e.target.files?.[0]||null)} style={{width:"100%",height:42,marginTop:6}}/></div></div>
 <div style={{display:"flex",gap:8,marginTop:15}}><button className="btn primary" onClick={ingest}>Validate batch</button><a className="btn" href="/sample-ingestion.json" download>Download sample JSON</a></div>
 {result&&<div className="notice" style={{marginTop:13}}>{result}</div>}
 </div>
 <div className="card" style={{marginTop:12}}><h3>Quality gates</h3><div className="topic"><span>Question number continuity</span><b>Required</b></div><div className="topic"><span>Four options</span><b>Required</b></div><div className="topic"><span>Correct answer mapping</span><b>Required</b></div><div className="topic"><span>Topic + subject</span><b>Required</b></div><div className="topic"><span>Diagram description</span><b>Flag if missing</b></div></div>
 </div></main>
}
