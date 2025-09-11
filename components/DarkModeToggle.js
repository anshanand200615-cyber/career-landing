'use client';
import { useEffect, useState } from 'react';
export function DarkModeToggle(){ const [dark,setDark]=useState(false);
  useEffect(()=>{ if(localStorage.getItem('theme')==='dark'){ setDark(true); document.documentElement.classList.add('dark'); }},[]);
  const toggle=()=>{ if(dark){ document.documentElement.classList.remove('dark'); localStorage.setItem('theme','light'); } else { document.documentElement.classList.add('dark'); localStorage.setItem('theme','dark'); } setDark(!dark); };
  return <button onClick={toggle} className="px-2 py-1 border rounded">{dark? 'Light':'Dark'}</button>;
}
