'use client';
import Link from 'next/link';
import { DarkModeToggle } from './DarkModeToggle';

export default function Navbar(){ return (
  <div className="flex items-center justify-between p-4 border-b">
    <div className="flex items-center gap-3">
      <Link href="/"><strong>toolsforcareer.com</strong></Link>
    </div>
    <div className="flex items-center gap-3">
      <Link href="/pricing" className="px-2">Pricing</Link>
      <Link href="/terms" className="px-2">Terms</Link>
      <Link href="/privacy" className="px-2">Privacy</Link>
      <DarkModeToggle />
    </div>
  </div>
); }
