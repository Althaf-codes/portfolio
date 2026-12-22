import { ProjectExplorer } from '@/components/projects/ProjectExplorer';
import { site } from '@/data/site';
import type { Metadata } from 'next';
export const metadata:Metadata={title:'The sketchbook',description:'Explore Flutter applications, full-stack products, AI automation and frontend engineering by Althafar Ali.',alternates:site.url?{canonical:`${site.url}/work`}:undefined};
export default function Work(){return <main id="main" className="container" style={{paddingBottom:100}}><div className="page-intro"><span className="eyebrow">THE WHOLE SKETCHBOOK</span><h1>Every page,<br/><em>start to finish.</em></h1><p>Client work, my own SaaS, Flutter apps, real-time systems and creative web. Filter by the kind of engineering that interests you.</p></div><ProjectExplorer/></main>}
