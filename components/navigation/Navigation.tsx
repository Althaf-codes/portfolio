'use client';
import Link from 'next/link';
import { useState } from 'react';
import { site } from '@/data/site';
export function Navigation(){
  const [open,setOpen]=useState(false);
  return <header className="navigation">
    <Link href="/" className="wordmark" aria-label="Althafar Ali home">Althaf.</Link>
    <button className="menu-toggle" aria-expanded={open} aria-controls="navigation-links" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
    <nav id="navigation-links" className={open?'nav-links is-open':'nav-links'} aria-label="Main navigation" onClick={()=>setOpen(false)}>
      <Link href="/#work">Work</Link>
      <Link href="/work">Sketchbook</Link>
      <Link href="/#journey">Journey</Link>
      <Link href="/#about">About</Link>
      {site.resume&&<a href={site.resume} download>Resume</a>}
      <Link className="nav-cta" href="/#contact">Say hello</Link>
    </nav>
  </header>;
}
