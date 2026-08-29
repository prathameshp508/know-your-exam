import Link from "next/link"
export default function Admin(){
 return <main className="page"><div className="container">
  <div className="eyebrow">Admin · CDS content operations</div>
  <h1>Content control center.</h1>
  <p className="muted">Manage paper ingestion, question validation and publishing status before content becomes student-visible.</p>
  <div className="grid grid3" style={{marginTop:20}}>
   <div className="card"><span className="muted">Pending papers</span><h2 style={{margin:"6px 0"}}>12</h2><p className="muted">Demo queue</p><Link className="btn primary" href="/admin/papers">Review papers</Link></div>
   <div className="card"><span className="muted">Questions to review</span><h2 style={{margin:"6px 0"}}>38</h2><p className="muted">Demo queue</p><Link className="btn primary" href="/admin/questions">Review questions</Link></div>
   <div className="card"><span className="muted">Ingestion health</span><h2 style={{margin:"6px 0"}}>94%</h2><p className="muted">Demo validation rate</p><Link className="btn" href="/admin/papers">Open pipeline</Link></div>
  </div>
  <div className="card" style={{marginTop:12}}>
   <h3>Recommended workflow</h3>
   <div className="topic"><span>1. Upload/render paper pages</span><span>Vision transcription</span></div>
   <div className="topic"><span>2. Validate structured questions</span><span>Schema + QA</span></div>
   <div className="topic"><span>3. Review flagged content</span><span>Human spot-check</span></div>
   <div className="topic"><span>4. Publish</span><span>Student-ready</span></div>
  </div>
 </div></main>
}
