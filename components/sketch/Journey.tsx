'use client';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { journey } from '@/data/featured';
import s from './sketch.module.css';

export function Journey(){
  const ref=useRef<HTMLOListElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:['start 0.75','end 0.6']});
  const draw=useSpring(scrollYProgress,{stiffness:80,damping:22});
  return <section id="journey" className={`container ${s.journey}`} aria-labelledby="journey-title">
    <div className={s.sectionHead}>
      <span className="eyebrow">EXPERIENCE · THE ROAD SO FAR</span>
      <h2 id="journey-title">Freelancer. Founder. <em>Creator, soon.</em></h2>
      <p>Since late 2022 I’ve worked for clients as a freelancer and built products of my own, from a SaaS to micro-SaaS launched in a month.</p>
    </div>
    <div className={s.road}>
      <svg className={s.roadLine} viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
        <path d="M20 0 C 34 120, 6 240, 20 360 S 34 600, 20 720 S 6 900, 20 1000" className={s.roadGhost}/>
        <motion.path d="M20 0 C 34 120, 6 240, 20 360 S 34 600, 20 720 S 6 900, 20 1000" className={s.roadInk} style={reduced?undefined:{pathLength:draw}}/>
      </svg>
      <ol ref={ref}>
        {journey.map((j,i)=><li key={j.title} className={j.soon?s.soon:undefined} style={{['--tilt' as string]:`${i%2?1.2:-1.2}deg`}}>
          <span className={`hand ${s.when}`}>{j.when}</span>
          <div className={s.note}>
            <span className={s.noteTag}>{j.tag}</span>
            <h3>{j.title}</h3>
            <p>{j.body}</p>
          </div>
        </li>)}
      </ol>
    </div>
  </section>;
}
