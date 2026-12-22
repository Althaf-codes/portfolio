'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import type { FeaturedChapter } from '@/data/featured';
import { DevMeetSketch } from './DevMeetSketch';
import { palette } from '@/data/theme';
import s from './sketch.module.css';

const PAPER=palette.paper,INK='#1c1a17',ACCENT='#bf3820';

export function Chapter({c,index,total}:{c:FeaturedChapter;index:number;total:number}){
  const ref=useRef<HTMLElement>(null);
  const video=useRef<HTMLVideoElement>(null);
  const reduced=useReducedMotion();
  const [clipSrc,setClipSrc]=useState<string|undefined>();
  const [playing,setPlaying]=useState(false);
  const {scrollYProgress:p}=useScroll({target:ref,offset:['start end','end start']});
  // Sketch → ink → colour, then the real thing plays.
  const reveal=useTransform(p,[.3,.6],[-.08,1.08],{clamp:true});
  const bg=useTransform(p,[.44,.58],[PAPER,c.bg]);
  const fg=useTransform(p,[.44,.58],[INK,c.fg]);
  const pop=useTransform(p,[.44,.58],[ACCENT,c.pop]);
  const popInk=useTransform(p,[.5,.51],['#ffffff',c.popInk??INK]);
  const pencilLeft=useTransform(reveal,v=>`${Math.min(100,Math.max(0,v*100))}%`);
  const pencilOpacity=useTransform(reveal,[-.02,.04,.94,1.02],[0,1,1,0]);
  const frameTilt=useTransform(p,[.2,.6],[-3,0]);
  useMotionValueEvent(p,'change',v=>{
    if(!c.clip||reduced)return;
    if(v>.18&&!clipSrc)setClipSrc(c.clip);
    const shouldPlay=v>.6&&v<.86;
    if(shouldPlay!==playing){setPlaying(shouldPlay);const el=video.current;if(el){if(shouldPlay)el.play().catch(()=>{});else el.pause();}}
  });
  const n=String(index+1).padStart(2,'0');
  const host=c.live?new URL(c.live).host:`${c.slug}.sketch`;
  return <motion.section ref={ref} id={index===0?'work':undefined} className={s.chapter} style={reduced?{background:c.bg,color:c.fg,['--pop' as string]:c.pop,['--pop-ink' as string]:c.popInk??INK}:{background:bg,color:fg,['--pop' as string]:pop,['--pop-ink' as string]:popInk}} aria-labelledby={`chapter-${c.slug}`}>
    <div className={s.chapterSticky}>
      <div className={`container ${s.chapterGrid}`}>
        <div className={s.chapterCopy}>
          <span className={s.chapterNumber} aria-hidden="true">{n}</span>
          <span className="eyebrow" style={{color:'inherit'}}>Chapter {n} / {String(total).padStart(2,'0')} · {c.kicker}</span>
          <h2 id={`chapter-${c.slug}`}>{c.title}</h2>
          <p className={s.chapterLine}>{c.line}</p>
          <p className={s.chapterRole}>{c.role}</p>
          <ul className={s.tags}>{c.tags.map(t=><li key={t}>{t}</li>)}</ul>
          <div className={s.chapterActions}>
            {c.inProgress?<span className={s.soonPill}>Case study when it ships</span>:<Link className={s.inkButton} href={`/work/${c.slug}`}>Read the story <span aria-hidden="true">→</span></Link>}
            {c.live&&<a className="text-link" href={c.live} target="_blank" rel="noopener noreferrer">Visit live ↗</a>}
          </div>
        </div>
        <motion.div className={s.frameWrap} style={reduced?undefined:{rotate:frameTilt}}>
          <div className={s.frame}>
            <div className={s.frameBar} aria-hidden="true"><i/><i/><i/><span>{host}</span></div>
            <div className={s.screen}>
              {c.inProgress?<DevMeetSketch/>:<>
                {c.sketch&&<Image className={s.sketchLayer} src={c.sketch} alt="" width={1600} height={900} sizes="(max-width:860px) 92vw, 58vw" aria-hidden="true"/>}
                {c.image&&<motion.div className={s.inkLayer} style={reduced?{['--r' as string]:1.2}:{['--r' as string]:reveal}}>
                  <Image src={c.image} alt={`${c.title}: the finished product`} width={1600} height={900} sizes="(max-width:860px) 92vw, 58vw"/>
                </motion.div>}
                {clipSrc&&<video ref={video} className={`${s.clip} ${playing?s.clipOn:''}`} src={clipSrc} muted loop playsInline preload="auto" aria-hidden="true"/>}
                {!reduced&&<motion.span className={s.travelPencil} style={{left:pencilLeft,opacity:pencilOpacity}} aria-hidden="true"/>}
              </>}
            </div>
          </div>
          <p className={`hand ${s.marginNote}`}><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M56 6 C 40 10, 20 18, 8 34 M8 34 l2 -14 M8 34 l13 -4"/></svg>{c.note}</p>
        </motion.div>
      </div>
    </div>
  </motion.section>;
}
