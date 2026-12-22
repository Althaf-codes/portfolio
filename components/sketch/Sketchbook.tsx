import Image from 'next/image';
import Link from 'next/link';
import { projects, uiStudies } from '@/data/projects';
import { featured } from '@/data/featured';
import s from './sketch.module.css';

// Everything that is not a chapter: a fanned stack of polaroids, then the full index.
export function Sketchbook(){
  const chapterSlugs=new Set(featured.map(f=>f.slug));
  const rest=projects.filter(p=>!chapterSlugs.has(p.slug));
  return <section id="sketchbook" className={s.sketchbook} aria-labelledby="sketchbook-title">
    <div className="container">
      <div className={s.sectionHead}>
        <span className="eyebrow">THE WHOLE SKETCHBOOK</span>
        <h2 id="sketchbook-title">And {rest.length+uiStudies.length} more pages.</h2>
        <p>Flutter apps, real-time systems, cloud pipelines, recreations and UI studies. Pick one up.</p>
      </div>
    </div>
    <ul className={s.polaroids}>
      {rest.map((p,i)=>{
        const m=p.media[0];
        return <li key={p.slug} style={{['--tilt' as string]:`${((i*37)%9)-4}deg`,['--i' as string]:i}}>
          <Link href={`/work/${p.slug}`} className={s.polaroid}>
            <div className={s.polaroidPhoto}>{m?<Image src={m.src} alt="" width={m.width} height={m.height} sizes="240px" unoptimized={['dental','pharmacy','snkr'].includes(p.slug)}/>:<span className={`hand ${s.polaroidBlank}`}>{p.shortTitle}</span>}</div>
            <strong className="hand">{p.shortTitle}</strong>
            <small>{p.capabilities.slice(0,2).join(' · ')}</small>
          </Link>
        </li>;
      })}
    </ul>
    <div className={`container ${s.sketchbookCta}`}>
      <Link className="button" href="/work">Open the whole sketchbook <span aria-hidden="true">→</span></Link>
    </div>
  </section>;
}
