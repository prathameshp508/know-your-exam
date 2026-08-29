import './globals.css'
import Link from 'next/link'
import ThemeToggle from '../components/theme-toggle'

export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>
  <nav className="nav"><div className="wrap navin">
   <Link className="brand" href="/">KNOW YOUR EXAM<span>EXAM INTELLIGENCE</span></Link>
   <div className="links"><Link href="/dashboard">Exams</Link><Link href="/mock-tests">Mock Tests</Link><Link href="/study-plan">Adaptive</Link><Link href="/intelligence">Intelligence</Link><Link href="/ai-tutor">AI Tutor</Link><Link href="/study-plan">Study Plan</Link><Link href="/pricing">Pricing</Link></div>
   <div className="navactions"><ThemeToggle/><Link className="btn primary" href="/dashboard">Start with CDS</Link></div>
  </div></nav>
  {children}
 </body></html>
}
