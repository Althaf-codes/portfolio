import { Intro } from '@/components/sketch/Intro';
import { Hero } from '@/components/sketch/Hero';
import { Manifesto } from '@/components/sketch/Manifesto';
import { Chapter } from '@/components/sketch/Chapter';
import { Sketchbook } from '@/components/sketch/Sketchbook';
import { Journey } from '@/components/sketch/Journey';
import { About } from '@/components/sketch/About';
import { Contact } from '@/components/sketch/Contact';
import { featured } from '@/data/featured';

export function Home(){
  return <>
    <Intro/>
    <Hero/>
    <Manifesto/>
    {featured.map((c,i)=><Chapter key={c.slug} c={c} index={i} total={featured.length}/>)}
    <Sketchbook/>
    <Journey/>
    <About/>
    <Contact/>
  </>;
}
