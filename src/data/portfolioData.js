export const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'missions', label: 'MISSIONS' },
  { id: 'arsenal', label: 'ARSENAL' },
  { id: 'rap-sheet', label: 'RAP SHEET' },
  { id: 'trophies', label: 'TROPHIES' },
  { id: 'heists', label: 'SERVICES' },
  { id: 'lookbook', label: 'LOOKBOOK' },
  { id: 'transmit', label: 'TRANSMIT' }
];

export const ABOUT_OPERATIVE_DATA = {
  eyebrow: '01 // ABOUT THE OPERATIVE',
  subtitle: 'CHARACTER DOSSIER',
  wantedStars: 5,
  bountyBank: '$15,000,000',
  statusLine: 'RANK 120 // STATUS: READY FOR CONTRACTS // RADIO: 104.7 VICE-FM',
  specs: [
    { label: 'ALIAS', value: 'AGUSTINA TAELYNN' },
    { label: 'CLASS', value: 'CREATIVE DIRECTOR & FULL-STACK DEVELOPER' },
    { label: 'BASE', value: 'MADURAI // OPERATING: GLOBALLY' },
    { label: 'EXPERIENCE', value: '8+ YEARS IN DIGITAL UNDERWORLD' },
    { label: 'STATUS', value: 'ACTIVE // HIGH DEMAND' }
  ],
  bio:
    'A seasoned creative mastermind and full-stack engineer architecting high-octane digital experiences at the intersection of interactive 3D WebGL, generative AI, and cutthroat frontend design. Known for executing high-stakes projects with precision code and bold visual swagger—transforming complex web infrastructure into immersive, award-winning digital empires.',
  territoryLabel: 'MADURAI HQ // TARGET TERRITORY',
  gtaStats: [
    { label: 'SPECIAL (CREATIVE DIRECTION)', percent: 98 },
    { label: 'STAMINA (3D WEBGL & INTERACTIVE)', percent: 95 },
    { label: 'FIREPOWER (FULL-STACK & AI)', percent: 91 },
    { label: 'STEALTH (UI/UX DESIGN & MOTION)', percent: 96 },
    { label: 'DRIVING (SYSTEMS & PERFORMANCE)', percent: 93 },
    { label: 'LUNG CAPACITY (PROJECT ENDURANCE)', percent: 90 }
  ],
  affiliations: [
    { id: 'nc', code: 'NC', tone: 'cyan', org: 'NIGHTCITY LABS', role: 'Lead Creative Technologist' },
    { id: 'as', code: 'A', tone: 'red', org: 'APEX SYNDICATE', role: 'Senior Full-Stack & AI' },
    { id: 'nd', code: 'ND', tone: 'violet', org: 'NEON DISTRICT', role: 'Interactive Frontend' }
  ],
  miniAwards: [
    { title: 'AWWWARDS —', sub: 'SITE OF THE DAY' },
    { title: 'FWA —', sub: 'FWA OF THE DAY' },
    { title: 'CSSDA —', sub: 'BEST UI / UX' }
  ]
};

export const HUD_TELEMETRY = {
  wantedStars: 5,
  radio: 'RADIO: 104.7 VICE-FM',
  status: 'AVAILABLE FOR CONTRACTS',
  rank: 'RANK 120'
};

export const HERO_DATA = {
  monogram: 'AT',
  brandHandle: '// AGUSTINA TAELYNN',
  firstName: 'AGUSTINA',
  lastName: 'TAELYNN',
  fullName: 'AGUSTINA TAELYNN',
  role: 'CREATIVE DIRECTOR & FULL-STACK DEVELOPER',
  tagline: 'CRAFTING HIGH-OCTANE DIGITAL EMPIRES  •  DESIGN  •  CODE  •  WEBGL  •  AI',
  primaryLabel: 'LAUNCH MISSION',
  primarySub: '[PORTFOLIO]',
  reelLabel: 'WATCH REEL',
  reelSub: '[VIDEO REVEAL]',
  meta: [
    { label: 'STATION:', value: 'MADURAI' },
    { label: 'XP:', value: '8+ YRS' },
    { label: 'REPUTATION:', value: 'LEGENDARY', stars: 5 },
    { label: '', value: 'ONLINE', isLive: true }
  ]
};

export const MISSIONS = [
  {
    id: 'cyber-heist',
    index: '01',
    tag: 'LIVE / WEBGL / REACT',
    title: 'MISSION: CYBER HEIST',
    subtitle: 'Web3 Automotive Experience',
    stars: 5,
    image: 'assets/project-cyber.png',
    stack: ['REACT', 'THREE.JS', 'WEBGL', 'GLSL'],
    details:
      'High-speed Web3 automotive experience featuring custom real-time vehicle reflections, WebGL telemetry HUDs, and sub-frame GSAP camera transitions.'
  },
  {
    id: 'street-sense',
    index: '02',
    tag: 'AI / PYTHON / NODE',
    title: 'MISSION: STREET SENSE',
    subtitle: 'AI Smart City Dashboard',
    stars: 4,
    image: 'assets/project-street.png',
    stack: ['PYTHON', 'NODE.JS', 'REACT', 'AI VISION'],
    details:
      'AI-powered urban intelligence dashboard processing live computer-vision intersection telemetry over low-latency Node & React spatial maps.'
  },
  {
    id: 'neural-drift',
    index: '03',
    tag: 'THREE.JS / SHADERS',
    title: 'MISSION: NEURAL DRIFT',
    subtitle: 'Generative 3D Audio Visualizer',
    stars: 5,
    image: 'assets/project-neural.png',
    stack: ['THREE.JS', 'SHADERS', 'WEB AUDIO', 'GSAP'],
    details:
      'Generative 3D audio-reactive visualizer pairing custom FFT shader waveforms with a classic muscle silhouette in a real-time WebGL studio.'
  }
];

export const WEAPON_SECTORS = [
  {
    id: 'react',
    label: 'REACT / NEXT.JS',
    icon: 'react',
    tone: 'cyan',
    score: '98%',
    summary: 'Component systems, SSR architecture & high-frame-rate UI engineering.'
  },
  {
    id: 'webgl',
    label: 'THREE.JS / WEBGL',
    icon: 'webgl',
    tone: 'cyan',
    score: '95%',
    summary: 'Custom GLSL shaders, interactive 3D scenes & hardware-accelerated storytelling.'
  },
  {
    id: 'ai',
    label: 'AI & PYTHON',
    icon: 'ai',
    tone: 'cyan',
    score: '91%',
    summary: 'Computer vision workflows, generative pipelines & smart automation.'
  },
  {
    id: 'node',
    label: 'NODE.JS / BACKEND',
    icon: 'python',
    tone: 'gold',
    score: '92%',
    summary: 'Resilient APIs, real-time WebSockets & scalable cloud infrastructure.'
  },
  {
    id: 'uiux',
    label: 'UI/UX & MOTION',
    icon: 'uiux',
    tone: 'gold',
    score: '96%',
    summary: 'Tactical design systems, Figma prototyping & high-contrast HUD interfaces.'
  },
  {
    id: 'creative',
    label: 'CREATIVE DIRECTION',
    icon: 'brush',
    tone: 'gold',
    score: '98%',
    summary: 'End-to-end visual storytelling, motion art direction & brand world-building.'
  }
];

export const ARSENAL_STATS = [
  { label: 'CREATIVE DIRECTION & ART DIRECTION', percent: 98, tone: 'gold' },
  { label: 'WEBGL, THREE.JS & 3D INTERACTIVE', percent: 95, tone: 'cyan' },
  { label: 'FULL-STACK & AI ARCHITECTURE', percent: 91, tone: 'gold' },
  { label: 'UI/UX DESIGN SYSTEMS & MOTION', percent: 96, tone: 'gold' }
];

export const ACTIVE_ARSENAL_MISSION = {
  eyebrow: 'ACTIVE MISSION:',
  title: 'THE BIG SCORE',
  subtitle: '(FULL-STACK + 3D FLAGSHIP)',
  bounty: '$15K+ BOUNTY',
  stars: 5,
  features: [
    'THREE.JS / WEBGL ENGINE',
    'NEXT.JS CORE',
    'AI INTEGRATION',
    'OPTIMIZED INFERENCE'
  ],
  targetDomain: 'VICE CITY / LOS SANTOS DIGITAL DOMAIN',
  gps: 'GPS: -62.4833° N 265.5335° W',
  presetBudget: '$25K+',
  presetScope: '[WEBGL / 3D]'
};

export const CASE_FILES = [
  {
    id: 'cf-1',
    header: 'CASE FILE: 2024 – PRESENT // LEAD CREATIVE TECHNOLOGIST @ NIGHTCITY LABS',
    status: 'ACTIVE // UNRESTRICTED',
    statusTone: 'active',
    photo: 'assets/polaroid-desk.png',
    summary:
      'Lead interactive 3D brand experiences, WebGL flagships, and AI integrations. Engineered custom GLSL shader pipelines and real-time multiplayer web mechanics for enterprise-level entertainment brands. Output: +210% user engagement.'
  },
  {
    id: 'cf-2',
    header: 'CASE FILE: 2022 – 2024 // SENIOR FULL-STACK & AI ENGINEER @ APEX SYNDICATE',
    status: 'COMPLETED // ARCHIVED',
    statusTone: 'archived',
    photo: 'assets/project-street.png',
    summary:
      'Architected high-scale microservices, computer vision pipelines, and real-time WebSocket dashboards handling 500K+ daily active users. Developed automated inference workflows & biometric security logic.'
  },
  {
    id: 'cf-3',
    header: 'CASE FILE: 2020 – 2022 // INTERACTIVE FRONTEND DEVELOPER @ NEON DISTRICT STUDIO',
    status: 'COMPLETED // ARCHIVED',
    statusTone: 'archived',
    photo: 'assets/project-cyber.png',
    summary:
      'Developed high-end WebGL graphics, GSAP scroll-driven storytelling platforms, and digital brand launch experiences for Tier-1 clients.'
  }
];

export const TROPHY_AWARDS = [
  {
    id: 'awwwards',
    title: 'AWWWARDS',
    subtitle: '— SITE OF THE DAY',
    project: 'Cyber Heist 3D',
    badgeType: 'seal',
    stars: 5
  },
  {
    id: 'fwa',
    title: 'FWA',
    subtitle: '— FWA OF THE DAY',
    project: 'Neural Drift Visualizer',
    badgeType: 'plaque',
    stars: 0
  },
  {
    id: 'cssda',
    title: 'CSS DESIGN AWARDS',
    subtitle: '— BEST UI / UX',
    project: 'Vice Studio OS',
    badgeType: 'trophy',
    stars: 0
  }
];

export const PRESS_OUTLETS = [
  { id: 'codrops', name: 'codrops' },
  { id: 'smashing', name: 'SMASHING MAGAZINE' },
  { id: 'muzli', name: 'Muzli' },
  { id: 'creativeboom', name: 'CREATIVE BOOM' }
];

export const ENGAGEMENT_TIERS = [
  {
    id: 'solo-recon',
    title: 'SOLO RECON',
    subtitle: 'UI/UX & PROTOTYPING',
    price: '$5K+',
    priceSub: '/ FIXED BOUNTY',
    deliverables: [
      'High-fidelity Figma design systems',
      'Interactive prototypes',
      'Kinetic motion design',
      'Brand tokens'
    ],
    timeline: '2 WEEKS DELIVERY',
    cta: 'HIRE OPERATIVE',
    presetBudget: '$5K – $10K',
    presetScope: '[UI/UX DESIGN]'
  },
  {
    id: 'big-score',
    title: 'THE BIG SCORE',
    subtitle: 'FULL-STACK + 3D FLAGSHIP',
    price: '$15K+',
    priceSub: '/ FULL MISSION',
    deliverables: [
      'Custom Three.js/WebGL experience',
      'Next.js frontend',
      'AI pipeline integrations',
      'CMS & backend architecture',
      'Full optimization'
    ],
    timeline: '4 – 6 WEEKS DELIVERY',
    cta: 'HIRE OPERATIVE',
    presetBudget: '$25K+',
    presetScope: '[WEBGL / 3D]'
  },
  {
    id: 'syndicate-retainer',
    title: 'SYNDICATE RETAINER',
    subtitle: 'CREATIVE TECH PARTNER',
    price: '$8K/MO',
    priceSub: '/ ONGOING CONTRACT',
    deliverables: [
      'Dedicated technical direction',
      'Rapid prototyping',
      'Recurring AI feature deployment',
      'Design system scaling',
      '20 hrs/week priority'
    ],
    timeline: '3-MONTH MINIMUM',
    cta: 'SECURE CONTRACT',
    presetBudget: '$10K – $25K',
    presetScope: '[AI / FULL-STACK]'
  }
];

export const BUDGET_OPTIONS = ['$5K – $10K', '$10K – $25K', '$25K+'];
export const SCOPE_OPTIONS = ['[WEBGL / 3D]', '[AI / FULL-STACK]', '[UI/UX DESIGN]', '[CONSULTING]'];
