'use client';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';
import { site } from '@/data/site';
import s from './sketch.module.css';

export function Hero(){
  const reduced=useReducedMotion();
  const mx=useMotionValue(0),my=useMotionValue(0);
  const sx=useSpring(mx,{stiffness:60,damping:16}),sy=useSpring(my,{stiffness:60,damping:16});
  const pencilX=useTransform(sx,v=>v*28),pencilY=useTransform(sy,v=>v*18),pencilR=useTransform(sx,v=>-24+v*6);
  const {scrollY}=useScroll();
  const lift=useTransform(scrollY,[0,700],[0,-120]);
  useEffect(()=>{
    if(reduced)return;
    const move=(e:PointerEvent)=>{mx.set(e.clientX/window.innerWidth-.5);my.set(e.clientY/window.innerHeight-.5)};
    window.addEventListener('pointermove',move);return()=>window.removeEventListener('pointermove',move);
  },[mx,my,reduced]);
  return <section className={s.hero} aria-labelledby="hero-title">
    <div className={s.heroGlow} aria-hidden="true"/>
    <div className={`container ${s.heroInner}`}>
      <p className={`hand ${s.hello}`}>hi, I’m <svg viewBox="0 0 90 40" aria-hidden="true"><path d="M4 30 C 30 36, 60 30, 84 8 M70 8 l14 0 l-2 14"/></svg></p>
      <h1 id="hero-title" className={s.name}>
        <svg viewBox="0 0 1000 250" role="img" aria-label="Althafar Ali">
          <text x="500" y="205" textAnchor="middle" className={s.nameOutline}>ALTHAFAR</text>
          <text x="500" y="205" textAnchor="middle" className={s.nameInk}>ALTHAFAR</text>
        </svg>
      </h1>
      <motion.div className={s.pencil} style={reduced?undefined:{x:pencilX,y:pencilY,rotate:pencilR}} aria-hidden="true">
        <svg viewBox="0 0 520 70"><defs><linearGradient id="wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f6c94c"/><stop offset=".5" stopColor="#f2b736"/><stop offset="1" stopColor="#d99a1e"/></linearGradient></defs>
          <rect x="70" y="14" width="390" height="42" rx="4" fill="url(#wood)" stroke="#1c1a17" strokeWidth="4"/>
          <path d="M70 14 4 35l66 21z" fill="#f3d6a8" stroke="#1c1a17" strokeWidth="4" strokeLinejoin="round"/>
          <path d="M28 27 4 35l24 8z" fill="#1c1a17"/>
          <rect x="440" y="12" width="34" height="46" fill="#c9c3b8" stroke="#1c1a17" strokeWidth="4"/>
          <rect x="474" y="12" width="40" height="46" rx="10" fill="#ef8fa5" stroke="#1c1a17" strokeWidth="4"/>
          <path d="M90 26h340M90 44h340" stroke="#1c1a1722" strokeWidth="3"/>
        </svg>
      </motion.div>
      <motion.div className={s.heroBottom} style={reduced?undefined:{y:lift}}>
        <p className={s.positioning}>Freelancer, Product Engineer, <strong>SaaS founder</strong> and soon-to-be creator. I plan it, design it, then <em>build it</em>: apps, AI products and web experiences people remember.</p>
        <div className={s.heroActions}>
          <Link className="button" href="#work">See the work <span aria-hidden="true">↓</span></Link>
          <Link className="button ghost" href="#contact">Start a project</Link>
        </div>
        <ul className={s.heroFacts} aria-label="At a glance">
          <li><span className="status-dot"/>Open for freelance work</li>
          <li>Freelancing since late 2022</li>
          <li>Founder of HuntIQ</li>
          <li><a href={site.github}>GitHub ↗</a></li>
        </ul>
      </motion.div>
      <p className={`hand ${s.drawHint}`} aria-hidden="true">psst… you can draw anywhere <svg viewBox="0 0 70 40"><path d="M4 8 C 24 4, 46 12, 60 32 M60 32 l-12 -2 M60 32 l1 -12"/></svg></p>
      <p className={`hand ${s.scrollCue}`} aria-hidden="true">scroll to ink it in ↓</p>
      <span className={`hand ${s.doodleA}`} aria-hidden="true">✶</span><span className={`hand ${s.doodleB}`} aria-hidden="true">✶</span>
    </div>
  </section>;
}
