'use client'
import {useMemo,useState} from "react"
const demo=[
 {id:1,n:1,subject:"General Knowledge",topic:"Indian Polity",status:"Needs review",difficulty:"Medium",question:"Which Article guarantees equality before the law?"},
 {id:2,n:2,subject:"General Knowledge",topic:"Modern History",status:"Validated",difficulty:"Medium",question:"The Non-Cooperation Movement was launched in which year?"},
 {id:3,n:5,subject:"Mathematics",topic:"Algebra",status:"Needs review",difficulty:"Easy",question:"If 3x + 5 = 20, what is x?"}
]
export default function Questions(){
 const [status,setStatus]=useState("All"); const list=useMemo(()=>demo.filter(x=>status==="All"||x.status===status),[status])
 return <main className="page"><div className="container"><div className="eyebrow">Admin · Questions</div><h1>Question review queue.</h1><div className="card" style={{marginTop:18}}><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Needs review</option><option>Validated</option></select><div className="grid" style={{marginTop:12}}>{list.map(q=><div className="card" key={q.id}><div style={{display:"flex",justifyContent:"space-between"}}><span className="muted">Q{q.n} · {q.subject} · {q.topic}</span><b>{q.status}</b></div><h3>{q.question}</h3><p className="muted">Difficulty: {q.difficulty}</p><div style={{display:"flex",gap:8}}><button className="btn primary" onClick={()=>alert("Demo: question marked validated.")}>Validate</button><button className="btn" onClick={()=>alert("Demo: review panel.")}>Review</button></div></div>)}</div></div></div></main>
}
