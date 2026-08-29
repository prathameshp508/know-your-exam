'use client'

import { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { createClient } from '../../lib/supabase/client'

export default function Login() {
  const router = useRouter()
  const params = useSearchParams()
  const [mode, setMode] = useState<'login'|'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setMessage('')
    try {
      const supabase = createClient()
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        router.push(params.get('next') || '/dashboard'); router.refresh()
      } else {
        const origin = window.location.origin
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback` } })
        if (error) throw error
        setMessage(data.session ? 'Account created.' : 'Check your email to confirm your account, then log in.')
        setMode('login')
      }
    } catch (err) { setMessage(err instanceof Error ? err.message : 'Unable to continue.') }
    finally { setLoading(false) }
  }

  return <main className="page"><div className="container" style={{maxWidth:520}}>
    <div className="eyebrow">Know Your Exam · CDS</div><h1>{mode === 'login' ? 'Welcome back.' : 'Create your account.'}</h1>
    <p className="muted">Your saved mock tests, performance, study plan and preferences will live here.</p>
    <form className="card" style={{marginTop:18,display:'grid',gap:12}} onSubmit={submit}>
      <div className="field"><label style={{display:'block',fontSize:11,fontWeight:750,color:'#718097',marginBottom:6}}>Email</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" style={{width:'100%',height:42,border:'1px solid #d5dee8',borderRadius:8,padding:'0 10px'}} /></div>
      <div className="field"><label style={{display:'block',fontSize:11,fontWeight:750,color:'#718097',marginBottom:6}}>Password</label><input required minLength={6} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" style={{width:'100%',height:42,border:'1px solid #d5dee8',borderRadius:8,padding:'0 10px'}} /></div>
      <button disabled={loading} className="btn primary" type="submit">{loading?'Please wait…':mode==='login'?'Log in':'Create account'}</button>
      {message && <div className="notice">{message}</div>}
      <button className="noticeButton" type="button" onClick={()=>{setMode(mode==='login'?'signup':'login');setMessage('')}}>{mode==='login'?'Need an account? Create one':'Already have an account? Log in'}</button>
    </form>
  </div></main>
}
