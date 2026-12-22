'use client';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import s from './sketch.module.css';

const words='I plan it. Then I build it. From the first idea to the shipped product, the interface and everything behind it.'.split(' ');

function Word({word,i,progress}:{word:string;i:number;progress:MotionValue<number>}){
  const start=i/words.length*.8,end=start+.22;
  const opacity=useTransform(progress,[start,end],[.14,1]);
  const blur=useTransform(progress,[start,end],['blur(3px)','blur(0px)']);
  const accent=word.startsWith('plan')||word.startsWith('build');
  return <motion.span style={{opacity,filter:blur}} className={accent?s.manifestoAccent:undefined}>{word} </motion.span>;
}

export function Manifesto(){
  const ref=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:['start 0.85','end 0.45']});
  return <section className={`container ${s.manifesto}`} aria-label="How I work">
    <div ref={ref}>
      <span className="eyebrow">THE IDEA</span>
      <p className={s.manifestoText}>{reduced?words.join(' '):words.map((w,i)=><Word key={i} word={w} i={i} progress={scrollYProgress}/>)}</p>
    </div>
    <ul className={s.roles}>
      <li><strong>Freelancer</strong><span>Apps, websites and interactive experiences for clients.</span></li>
      <li><strong>SaaS founder</strong><span>HuntIQ, Call Me Santa and DevMeet: products I run.</span></li>
      <li><strong>Creator <em className="hand">soon</em></strong><span>Building in public, from plan to shipped.</span></li>
    </ul>
  </section>;
}
