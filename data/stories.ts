import type { Project } from '@/types/project';

// Project narratives describe implemented work. Research questions live in docs/CONTENT-TODO.md.
export const stories: Record<string, Project['caseStudy']> = {
  '100xdev': {
    context: 'I built 100xDev to bring learning and building closer together. Courses, developer content, conversations and project launches usually live in separate tools. I wanted a Flutter application where someone could watch a lesson, return to a saved article and discover what other developers were making—all within one connected product.',
    flow: [{label:'Flutter',detail:'Feature-specific Bloc state'}, {label:'Node.js / TypeScript',detail:'APIs, sockets & integrations'}, {label:'PostgreSQL + Redis',detail:'Product records & caching'}],
    architecture: [
      {title:'Giving each feature room to grow',detail:'I structured the Flutter application around feature-specific Bloc state and separated UI, repository and service responsibilities. Courses, blogs, chat and payments have different lifecycles; keeping their state separate let me work on those areas without putting the entire product into one shared state object.'},
      {title:'Reading beyond the network request',detail:'I used Hive to cache blog records locally. The reading experience can retrieve stored content instead of depending on another successful request. I kept that responsibility in a blog-cache service, separate from the widgets that display the article.'},
      {title:'Learning is more than a play button',detail:'I connected course browsing, curriculum navigation and HLS video playback. Alongside video, the app brings together learning material and a Gemini-powered course assistant. That meant coordinating media, content and assistance within the same course experience.'},
      {title:'A community around the content',detail:'I integrated Socket.IO for real-time interaction and built social features around following, comments and conversations. The Launchpad gives developer projects their own place in the application, with discovery, upvotes and discussion connected to the wider community.'},
      {title:'From reading code to working with it',detail:'I integrated Judge0 into the backend for code execution and built the project Launchpad alongside the learning areas. These workflows extend the product beyond consuming content: developers can engage with code and share what they are building.'},
      {title:'The services behind the interface',detail:'I built the connected backend with Node.js and TypeScript, using Prisma with PostgreSQL for relational product data and Redis for caching. Socket.IO handles real-time events. Razorpay connects payment workflows, while Firebase and AWS support the application’s identity, notifications and media integrations.'},
    ],
    reflection: 'Building a broad Flutter product made the boundaries between features as important as the features themselves. The work I value most here is connecting very different experiences—reading, watching, talking and building—without treating the backend as an afterthought.',
  },
  huntiq: {
    context: 'Job searching is fragmented. A candidate can spend an afternoon tailoring a resume, answering the same application questions, tracking roles and trying to find the right person to contact. I built HuntIQ to connect those workflows, with a Chrome extension, a web experience and the services behind both.',
    flow: [{label:'Extension + web',detail:'Candidate workflows'}, {label:'Fastify services',detail:'AI, automation & access'}, {label:'PostgreSQL + Redis',detail:'Product data & supporting state'}],
    architecture: [
      {title:'One product across several surfaces',detail:'I designed and built the browser extension, web experience and backend services. The extension brings assistance into the application process; the web experience connects job tracking, resumes and outreach. My role spans the interaction a candidate sees and the product infrastructure that supports it.'},
      {title:'Working where applications happen',detail:'I built application automation for LinkedIn, Indeed and ATS application forms. The engineering challenge is that these are different browser experiences, not one consistent form. I structured the product around those workflows while keeping privileged operations outside page-level contexts.'},
      {title:'AI with candidate context',detail:'I connected job analysis with profile-aware answers, tailored resumes and cover letters. Gemini, OpenAI and Claude integrations support these AI workflows. The useful unit is the candidate’s task: understanding a role and preparing relevant application material.'},
      {title:'The infrastructure of a paid product',detail:'I built authentication, trials, subscriptions, payments, entitlements and usage tracking around a Fastify backend. PostgreSQL stores the product’s records, with Redis supporting backend state and caching. Access and usage belong in the service layer so that the extension and web experience can share the same product rules.'},
      {title:'Clear boundaries inside the browser',detail:'I deliberately separated privileged operations and sensitive configuration from page-level and content-script contexts. That separation lets the product work alongside third-party application pages without making those pages the authority for protected operations.'},
      {title:'Connecting the rest of the search',detail:'I brought job tracking, referral discovery and recruiter outreach into the product alongside application assistance. Designing across those areas pushed me to think about the complete journey—from finding a role to keeping track of the next conversation.'},
    ],
    reflection: 'HuntIQ brought my frontend, backend and automation work into one product. The central challenge was continuity: making a collection of demanding tasks feel connected while keeping the browser, AI workflows and commercial infrastructure clearly separated.',
  },
  'video-on-demand': {
    context: 'I wanted to go beyond recreating a streaming interface and build the media pipeline behind playback. A large uploaded video is not yet a good streaming experience. This project connects a Netflix-inspired Flutter client to the processing steps that turn source media into adaptive HLS playback.',
    flow: [{label:'Upload',detail:'S3'}, {label:'Queue',detail:'SQS'}, {label:'Process',detail:'Lambda + MediaConvert'}, {label:'Play',detail:'HLS + Flutter'}],
    architecture: [
      {title:'Decoupling upload from processing',detail:'I used S3 for uploaded media and SQS to queue processing work. Video conversion takes time, so the upload and processing stages have separate responsibilities rather than holding one synchronous request open through the entire workflow.'},
      {title:'Preparing video for changing connections',detail:'I connected Lambda and AWS Elemental MediaConvert to produce HLS segments and playlists at multiple resolutions. That gives the player alternative renditions instead of a single large file for every connection.'},
      {title:'The Flutter viewing experience',detail:'I built browsing, content details and playback in Flutter, with Bloc managing feature state. The Netflix-inspired interface gave the project a familiar viewing pattern; the deeper work was connecting that interface to my own backend and media pipeline.'},
      {title:'Connecting content and access',detail:'I used a Node.js backend and MongoDB for application data, with Firebase authentication in the Flutter client. Media metadata and playback access connect the catalogue to the processed output in S3.'},
    ],
    reflection:'This project changed how I think about a play button. The interface is the final step in a chain of storage, queued work, transcoding and delivery. Building that chain made cloud architecture a practical part of my Flutter work.',
  },
  'complete-chat': {
    context:'Real-time messaging is more than displaying bubbles. I built Complete Chat to work through the relationship between live events, persistent history and the state each person sees. The result connects a responsive Flutter client to a Node.js messaging backend.',
    flow:[{label:'Flutter client',detail:'Provider · presence · receipts'},{label:'Socket.IO + Redis Pub/Sub',detail:'Live event distribution'},{label:'MongoDB',detail:'Persistent conversation history'}],
    architecture:[
      {title:'Making conversation state visible',detail:'I built private and group messaging with presence, last-seen information, unread counts and message receipts. Provider manages the Flutter client state, while Socket.IO carries events between the client and server.'},
      {title:'History and delivery are different jobs',detail:'I used MongoDB to persist messages and Redis Pub/Sub to broadcast events across server instances. The database keeps conversation history; Pub/Sub distributes live events. Keeping those responsibilities distinct is central to the backend.'},
      {title:'One conversation, different screens',detail:'I adapted the Flutter interface for mobile and desktop: a focused conversation on a phone, and a conversation list alongside the active thread on a wider screen. Firebase provides phone authentication and storage integration.'},
    ],
    reflection:'The interesting work was keeping the visible conversation aligned with what was happening across clients and services. Presence, receipts and persistence each describe a different part of that shared state.',
  },
  'mark-cuban-universe': {
    context: 'Most company portfolios are a grid of logos. I wanted to see what happens when a portfolio becomes a place you travel through. This unofficial concept turns Mark Cuban Companies into one continuous, scroll-driven 3D journey: Shark Tank, Healthcare, Blockchain, Projects, Film / Media and Research each become their own world, joined by cinematic transitions.',
    flow: [{label:'Scroll',detail:'Lenis + one GSAP timeline'}, {label:'Cinema state',detail:'A 0→1 value per chapter'}, {label:'One canvas',detail:'React Three Fiber worlds & camera'}, {label:'HTML layer',detail:'Cards, detail pages & menu'}],
    architecture: [
      {title:'One timeline, one camera',detail:'I built the whole experience on a single pinned GSAP ScrollTrigger timeline, driven by Lenis. Each chapter is a 0→1 value in a shared state object that the scene reads every frame, so React never re-renders per frame. One camera rig owns every move, and each world exposes pure pose functions. Tests check that every chapter’s entry pose matches the previous chapter’s exit, so the journey never jumps.'},
      {title:'Worlds that feel distinct',detail:'Each hub is its own procedural environment in Three.js: a Shark Tank pavilion, a glass healthcare institute on a floating island, a stone blockchain hub, a builder’s monolith, a film reel at sunset and a knowledge observatory. Signage and textures are drawn on canvases rather than downloaded, so the worlds stay light while still looking finished.'},
      {title:'Transitions that tell a story',detail:'No two journeys use the same device. A power sphere bursts into the Shark Tank forecourt, a hyperspace jump carries you to Healthcare, a chain of glass blocks writes itself across the sky to Blockchain, a projector beam unspools film to the reel, and a paper pop-up book opens onto the observatory.'},
      {title:'Keeping a heavy scene smooth',detail:'One canvas hosts every world. Worlds mount in stages behind the loader, and a background warm-up compiles shaders and uploads textures world by world, in journey order, while the visitor scrolls. The rendering tier is chosen once from the GPU, with a pixel budget for integrated graphics, so quality never switches mid-journey. I profiled hub entries on real hardware and brought the stalls down from hundreds of milliseconds.'},
      {title:'Content you can actually read',detail:'Readable text lives in HTML, positioned over the 3D scene from projected screen bounds. Each hub has curated stops, a shared company detail page in the hub’s palette, and a full collection with search and tag filters. A menu jumps straight to any chapter.'},
      {title:'Built for every visitor',detail:'Reduced-motion and no-WebGL paths use the same state and controls as the full experience, so the content stays reachable without the cinematics. Dialogs restore focus, Escape closes them, and touch scrolling is tuned so one swipe reaches the next stop on mobile.'},
    ],
    reflection: 'This project taught me to treat motion as architecture. A single source of truth for progress, one owner for the camera and tested boundaries between chapters are what let a long, ambitious scene stay predictable and smooth.',
  },
  'basil-joseph': {
    context: 'Basil Joseph makes feel-good films, so his production house deserved a website that makes people smile. I pitched it as a story instead of a page: Superbaby, the little hero from the company logo, guides you through Basil’s life and work, one hand-drawn scene at a time.',
    flow: [{label:'Scroll',detail:'Lenis + GSAP ScrollTrigger'}, {label:'Scenes',detail:'Eight self-contained chapters'}, {label:'Hand-built SVG',detail:'Every part can move'}, {label:'Sound',detail:'The laugh, the crash, the flip'}],
    architecture: [
      {title:'A hero you scroll',detail:'The opening scene is driven entirely by scroll. Superbaby straightens the Leaning Tower, pokes it once too often and knocks it over, ending on the logo. Scrolling back rewinds the whole thing, so the visitor directs the joke.'},
      {title:'Drawn to move',detail:'Every character and prop is hand-built SVG rather than an image. Arms, capes, eyes and debris are separate parts, so they can be animated individually, and the art stays crisp on every screen.'},
      {title:'Play, not just read',detail:'The tickle test lets visitors rub a feather over Superbaby until he laughs Basil’s famous laugh, cut from the company’s own intro video. A giggle-o-meter, a wobbly trophy shelf you can poke, and a clapperboard that flips to reveal the first production keep the page playful.'},
      {title:'One guide through the journey',detail:'Between scenes, a single Superbaby flies from one chapter to the next, so he carries the story through the road so far, the director’s comic book, a strip of cinema tickets for his roles and the postcard contact form.'},
    ],
    reflection: 'This project is where my design and engineering met fully. Character, timing and sound matter as much as code, and the best interaction is the one that makes someone laugh out loud.',
  },
  'call-me-santa': {
    context: 'Parents want Christmas magic that feels personal, not a recorded message. I built and launched Call Me Santa: a parent books a call, tells Santa about their child, and the child answers a real-time voice call from Santa right in the browser.',
    flow: [{label:'Book',detail:'Child brief + plan + checkout'}, {label:'Pay',detail:'PayPal or Dodo Payments'}, {label:'Call',detail:'ElevenLabs voice agent in the browser'}, {label:'Keepsake',detail:'Summary email + certificate'}],
    architecture: [
      {title:'Santa who actually knows them',detail:'The parent shares the child’s name, age, what they love and one thing they did well this year, then picks a kind mission. Santa’s voice agent uses that brief to praise the exact thing they did well, ask about their wish and set the mission.'},
      {title:'A call that feels like a call',detail:'The call link opens a full-screen incoming-call screen that rings like a real phone, and the conversation runs in the browser on any phone, tablet or computer with a microphone. No phone number or network charges are involved.'},
      {title:'Safe by design',detail:'Santa never asks for private details, steers tricky questions back to the parent, never promises a gift and wraps up warmly on time with his pocket watch. The child’s wish is sent privately to the parent instead.'},
      {title:'A real product, end to end',detail:'I built bookings on Supabase, checkout with PayPal and Dodo Payments, webhooks that settle each call, transactional emails with a fallback provider, and a printable keepsake certificate. It runs on Cloudflare with three priced plans.'},
    ],
    reflection: 'Shipping a paid product taught me that the magic is only half of it. Refund terms, email deliverability and a calm checkout matter just as much as the voice that makes a child light up.',
  },
  'road-to-doomsday': {
    context: 'With Avengers: Doomsday coming, fans needed a way to catch up on the whole Marvel Cinematic Universe in the order the story actually happens. I built Road to Doomsday: a fan-made chronicle that turns fifty-five titles into one unbroken line through time.',
    flow: [{label:'Story order',detail:'55 titles, 1943 → Doomsday'}, {label:'Time stream',detail:'Scroll-drawn line & seals'}, {label:'Your progress',detail:'Saved in the browser'}, {label:'Archives',detail:'Characters, guides, stones, events, quiz'}],
    architecture: [
      {title:'A timeline you travel down',detail:'The time stream draws itself as you scroll, with a sticky year, a seal for every chapter and a rail of the characters on screen. Each title opens into its own dossier page with a short story recap.'},
      {title:'Built around catching up',detail:'Visitors seal what they have watched, hide watched titles, take an 18-title fast track and see how many minutes they need to finish before release. Progress is stored in the browser, so there are no accounts.'},
      {title:'A countdown that knows where you are',detail:'Opening dates differ by country, so the countdown detects the visitor’s country from their time zone and counts to local midnight on release day.'},
      {title:'A whole universe of reference',detail:'I added archives for 75 characters, watch guides, the Infinity Stones, major events and a quiz, plus a live visitor counter backed by Redis and a dark Doom theme with a duotone image grade.'},
    ],
    reflection: 'A fan project is still a product. Getting fifty-five titles, seventy-five characters and a release countdown to feel calm and navigable was an exercise in content design as much as code.',
  },
  'dodo-documentation': {
    context:'I rebuilt the Dodo Payments documentation experience as an independent React and TypeScript frontend exercise. I wanted to work on the systems that make a large documentation site usable: navigation, rich content, API reference rendering and search.',
    flow:[{label:'MDX + OpenAPI',detail:'Content and API definitions'},{label:'React + TypeScript',detail:'Navigation & reference renderer'},{label:'MiniSearch',detail:'Searchable documentation'}],
    architecture:[{title:'Content as a system',detail:'I connected MDX content to generated navigation so the reading experience and the information architecture belong to the same system. Nested navigation, page actions and links support movement through the documentation.'},{title:'Rendering the API reference',detail:'I built the reference presentation around OpenAPI definitions, including request fields and code samples. The renderer turns structured API information into readable pages rather than relying on a separate hand-built layout for each endpoint.'},{title:'Finding the next useful page',detail:'I integrated MiniSearch with a generated search index and a keyboard-accessible search dialog. Results connect documentation and API pages, while recent pages provide a quick way back into the reading flow.'}],
    reflection:'The challenge was consistency across a large content surface. This project let me connect detailed interface work with content modelling, navigation and developer tooling.',
  },
  'alba-cars': {
    context:'I built an independent vehicle-detail concept to explore how a premium automotive page could make a car easier to inspect. Photography stays at the centre, with an interactive exterior viewer available when someone wants a closer look.',
    flow:[{label:'Photo gallery',detail:'Default browsing experience'},{label:'Activate 360°',detail:'Load current frame first'},{label:'Explore',detail:'24 angles × 3 elevations'}],
    architecture:[{title:'A closer look, without a runtime 3D engine',detail:'I built the exterior viewer around 72 optimized frames: 24 azimuth angles at three elevations. Pointer movement changes the current frame, with keyboard controls, zoom and reset behaviour. The view is an image sequence, so it works without a browser-side 3D engine.'},{title:'Load the experience when it is wanted',detail:'I kept the normal photo gallery as the default and deferred the viewer until activation. The current frame loads first, followed by nearby angles and elevations, then the remaining sequence. Browser caching and in-memory frame reuse support revisiting views.'},{title:'An intentional tradeoff',detail:'I chose image sequences for predictable visual output and straightforward delivery. The tradeoff is viewpoint freedom: visitors can explore the prepared camera positions, rather than move a camera freely through a real-time scene.'},{title:'Interaction across devices',detail:'I implemented pointer dragging, keyboard navigation and touch interaction, alongside a responsive photo gallery and lightbox. The surrounding page includes vehicle information, comparison and finance controls, so the viewer stays part of a complete browsing experience.'}],
    reflection:'The most useful interaction is sometimes the one that asks less of the browser. Here, a carefully loaded sequence adds another way to inspect the car while keeping photography as the starting point.',
  },
};
