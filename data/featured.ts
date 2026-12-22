import { palette } from './theme';

// The six chapters on the home page. Everything else lives in the sketchbook (/work).
export interface FeaturedChapter {
  slug: string;
  title: string;
  kicker: string; // what it is, in a few words
  line: string; // one-line story
  role: string;
  tags: string[];
  note: string; // handwritten margin note
  live?: string;
  image?: string; // colour layer
  sketch?: string; // pencil layer
  clip?: string; // short silent loop, loaded on demand
  bg: string; // chapter colour once inked
  fg: string;
  pop: string; // accent
  popInk?: string; // text on the accent button
  inProgress?: boolean;
}

export const featured: FeaturedChapter[] = [
  {slug:'mark-cuban-universe',title:'Mark Cuban Universe',kicker:'Interactive 3D web',line:'A company portfolio, reimagined as one cinematic, scroll-driven journey through six 3D worlds.',role:'Creative development & 3D engineering',tags:['React Three Fiber','Three.js','GSAP'],note:'every world built in code, no 3D models',live:'https://markcuban.vercel.app/',image:'/projects/markcuban/sharktank.jpg',sketch:'/sketches/mark-cuban-universe.webp',clip:'/clips/mark-cuban-universe.mp4',bg:'#0f1730',fg:'#f2ead8',pop:'#e8b65a'},
  {slug:'basil-joseph',title:'Basil Joseph',kicker:'Hand-drawn storytelling',line:'A pitch website told by Superbaby. Scroll to help him push the Leaning Tower. Then tickle him.',role:'Concept, illustration & creative development',tags:['SVG','GSAP','Sound design'],note:'drawn by hand, every part moves',image:'/projects/basil/oops.jpg',sketch:'/sketches/basil-joseph.webp',clip:'/clips/basil-joseph.mp4',bg:'#8fcbe6',fg:'#1c1a17',pop:'#9e1020',popInk:'#fff'},
  {slug:'call-me-santa',title:'Call Me Santa',kicker:'Micro-SaaS · Voice AI',line:'Parents book a personal AI voice call from Santa. Their child answers it right in the browser.',role:'Founder · design & full-stack',tags:['ElevenLabs','Supabase','Payments'],note:'a real, paid product',live:'https://callmesanta.online/',image:'/projects/santa/home.jpg',sketch:'/sketches/call-me-santa.webp',clip:'/clips/call-me-santa.mp4',bg:'#b3122b',fg:'#fff6ef',pop:'#ffd36b'},
  {slug:'road-to-doomsday',title:'Road to Doomsday',kicker:'Fan product',line:'Fifty-five Marvel stories on one unbroken, scroll-drawn line through time.',role:'Product, design & full-stack',tags:['Next.js','Redis','Content design'],note:'55 titles · 75 characters',live:'https://doomsday-chronicle.vercel.app/',image:'/projects/doomsday/home.jpg',sketch:'/sketches/road-to-doomsday.webp',clip:'/clips/road-to-doomsday.mp4',bg:'#0c1a14',fg:'#e9e3cf',pop:'#d9b25f'},
  {slug:'huntiq',title:'HuntIQ',kicker:'SaaS · AI automation',line:'Less repetition, more possibility: AI-assisted job applications across a Chrome extension, web app and backend.',role:'Founder · product & full-stack',tags:['Chrome extension','Fastify','Gemini · OpenAI · Claude'],note:'my SaaS, since Jan 2026',live:'https://huntiq.in',image:'/projects/huntiq/product.png',sketch:'/sketches/huntiq.webp',bg:'#1d1a4d',fg:'#f3f0ff',pop:'#8ea2ff'},
  {slug:'devmeet',title:'DevMeet',kicker:'Now building',line:'Spontaneous one-to-one video conversations between developers.',role:'Founder · product & full-stack',tags:['Next.js','Fastify','WebRTC','Redis'],note:'still a sketch. for now.',bg:palette.paper,fg:'#1c1a17',pop:'#bf3820',inProgress:true},
];

export const journey = [
  {when:'Late 2022',title:'Went freelance',body:'Started building apps and websites for clients: Flutter apps, full-stack products and, later, interactive web.',tag:'Freelance'},
  {when:'The Flutter years',title:'Learned by shipping',body:'A learning platform, a video-on-demand pipeline on AWS, a real-time chat system and an IoT vehicle monitor.',tag:'Products'},
  {when:'Jan 2026',title:'Founded HuntIQ',body:'My SaaS for AI-assisted job applications: Chrome extension, web app, subscriptions and the backend behind them.',tag:'Founder · SaaS'},
  {when:'Sep 2026',title:'Started DevMeet',body:'Spontaneous video conversations between developers. In active development.',tag:'Founder'},
  {when:'Nov 2026',title:'Went cinematic',body:'Mark Cuban Universe: a portfolio told as a 3D journey through six worlds.',tag:'Creative web'},
  {when:'Dec 2026',title:'Shipped three in a month',body:'Call Me Santa (a paid micro-SaaS), Road to Doomsday (a fan product) and a hand-drawn pitch for Basil Joseph.',tag:'Micro-SaaS'},
  {when:'Next',title:'Building in public',body:'Videos on how I plan and build products, from the first plan to the shipped screen.',tag:'Creator · soon',soon:true},
];
