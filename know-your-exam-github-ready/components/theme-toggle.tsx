'use client'
import {useEffect,useState} from 'react'
export default function ThemeToggle(){const [dark,setDark]=useState(false);useEffect(()=>{const d=localStorage.getItem('kye-theme')==='dark';document.body.classList.toggle('darkMode',d);setDark(d)},[]);return <button className="btn theme" onClick={()=>{const next=!dark;document.body.classList.toggle('darkMode',next);localStorage.setItem('kye-theme',next?'dark':'light');setDark(next)}} aria-label="Toggle theme">{dark?'☀ Light':'☾ Dark'}</button>}
