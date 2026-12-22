'use client';
import { useState } from 'react';
import { site } from '@/data/site';
import s from './sketch.module.css';

// Press the wax seal: it stamps, then opens a pre-addressed email.
export function Contact(){
  const [sealed,setSealed]=useState(false);
  const [copied,setCopied]=useState(false);
  const seal=()=>{setSealed(true);setTimeout(()=>{window.location.href=`mailto:${site.email}?subject=${encodeURIComponent('Let’s build something')}`},520);setTimeout(()=>setSealed(false),1800)};
  const copy=async()=>{try{await navigator.clipboard.writeText(site.email);setCopied(true);setTimeout(()=>setCopied(false),1600)}catch{}};
  return <section id="contact" className={s.contact} aria-labelledby="contact-title">
    <div className={`container ${s.contactInner}`}>
      <div className={s.envelope}>
        <span className="eyebrow">SEND A LETTER</span>
        <h2 id="contact-title">Got an idea? <em>Let’s sketch it.</em></h2>
        <p>Freelance projects, SaaS ideas, collaborations or just a hello. I reply to every letter.</p>
        <div className={s.contactRow}>
          <button className={`${s.seal} ${sealed?s.sealPressed:''}`} onClick={seal} aria-label={`Email ${site.email}`}>
            <svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 6c8 0 10 6 17 8s14-2 19 4 2 12 6 18 10 9 10 17-6 10-8 17 2 14-4 19-12 2-18 6-9 10-17 10-10-6-17-8-14 2-19-4-2-12-6-18S6 66 6 58s6-10 8-17-2-14 4-19 12-2 18-6S52 6 60 6z" fill="#b3122b"/><circle cx="60" cy="60" r="34" fill="none" stroke="#7d0b1c" strokeWidth="3"/><text x="60" y="74" textAnchor="middle" fontFamily="var(--font-caveat)" fontWeight="700" fontSize="44" fill="#f6d9c8">A</text></svg>
            <span>{sealed?'Sealed!':'Press to send'}</span>
          </button>
          <div className={s.emailLine}>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <button onClick={copy} className="text-link">{copied?'Copied ✓':'Copy'}</button>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
