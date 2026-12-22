'use client';
import { useEffect, useState } from 'react';
import s from './sketch.module.css';

// A pencil signs the name once per visit. Any click or key skips it.
export function Intro(){
  const [state,setState]=useState<'hidden'|'drawing'|'leaving'>('hidden');
  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce||navigator.webdriver||sessionStorage.getItem('signed'))return;
    sessionStorage.setItem('signed','1');
    const start=requestAnimationFrame(()=>setState('drawing'));
    const leave=setTimeout(()=>setState('leaving'),1900);
    const done=setTimeout(()=>setState('hidden'),2600);
    const skip=()=>{setState('leaving');setTimeout(()=>setState('hidden'),500)};
    window.addEventListener('pointerdown',skip,{once:true});window.addEventListener('keydown',skip,{once:true});
    return()=>{cancelAnimationFrame(start);clearTimeout(leave);clearTimeout(done);window.removeEventListener('pointerdown',skip);window.removeEventListener('keydown',skip)};
  },[]);
  if(state==='hidden')return null;
  return <div className={`${s.intro} ${state==='leaving'?s.introLeaving:''}`} aria-hidden="true">
    <svg viewBox="0 0 600 220" className={s.signature}>
      <text x="300" y="150" textAnchor="middle">Althaf.</text>
      <path className={s.signatureLine} d="M120 182 C 220 168, 380 196, 486 172"/>
    </svg>
    <span className={s.introHint}>signing in…</span>
  </div>;
}
