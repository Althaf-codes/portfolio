import s from './sketch.module.css';

const kit=[
  {name:'Frontend',items:['React','Next.js','TypeScript','Flutter','Dart','SVG & motion']},
  {name:'Backend & data',items:['Node.js','Fastify','Socket.IO','PostgreSQL','Redis','MongoDB']},
  {name:'AI & automation',items:['OpenAI','Gemini','Claude','ElevenLabs','Chrome extensions']},
  {name:'Cloud',items:['AWS','Cloudflare','Vercel','Supabase','Firebase']},
];

export function About(){
  return <section id="about" className={`container ${s.about}`} aria-labelledby="about-title">
    <div className={s.aboutLeft}>
      <span className="eyebrow">A LITTLE CONTEXT</span>
      <h2 id="about-title">Started with circuits. <em>Now I plan &amp; build.</em></h2>
      <p className={`hand ${s.aboutScribble}`}>B.Tech, Electronics & Communication ✎</p>
    </div>
    <div className={s.aboutRight}>
      <p className={s.aboutLead}>I’m Althafar, a self-taught product engineer from India. Flutter was my way in; building complete products took me into backends, real-time systems, cloud media, AI and, lately, illustrated, cinematic web.</p>
      <p>I work two ways: as a freelancer, shaping apps and websites for clients, and as a founder, building and running my own SaaS. Next, I’ll be sharing the process on video.</p>
      <div className={s.kit}>{kit.map(k=><div key={k.name}><span className="eyebrow">{k.name}</span><ul>{k.items.map(i=><li key={i}>{i}</li>)}</ul></div>)}</div>
      <ul className={s.stickers} aria-label="Achievements">
        <li style={{['--tilt' as string]:'-4deg'}}><strong>2nd</strong>AI Hackathon</li>
        <li style={{['--tilt' as string]:'3deg'}}><strong>2nd</strong>Scimit intercollege</li>
        <li style={{['--tilt' as string]:'-2deg'}}><strong>Finalist</strong>Zoho CliqTrix</li>
      </ul>
    </div>
  </section>;
}
