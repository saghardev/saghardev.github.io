// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Saghar Siddique',
  firstName: 'Saghar',
  lastName: 'Siddique',
  title: 'Senior Unity Game Developer',
  location: 'Lahore, Punjab, Pakistan',
  email: 'muhammadsaghar169@gmail.com',
  github: 'https://github.com/saghardev',
  linkedin: 'https://www.linkedin.com/in/saghar-siddique-%F0%9F%87%B5%F0%9F%87%B8-b3483a1ba',
  resume: '/Saghar-Siddique-Resume.pdf',
  roles: [
    'Unity Game Developer',
    'Solo Game Architect',
    'Performance & 60 FPS Specialist',
    'Gemini & Claude AI Integrator',
    'Technical Team Mentor',
  ],
  summary:
    'Senior Unity Game Developer with 5+ years of experience architecting and shipping commercial mobile games from empty project to millions of players. Proficient in C#, clean SOLID architecture, UniTask, Shader Graph, UI Toolkit, full-stack Firebase with Gemini AI backends, and Claude AI agentic development workflows.',
}

export const stats = [
  { value: 5, suffix: '+', label: 'Years Unity Experience', tag: 'Senior Level', icon: '⏱️' },
  { value: 3, suffix: 'M+', label: 'Google Play Downloads', tag: 'Proven Scale', icon: '📈' },
  { value: 100, suffix: '%', label: 'Solo-Built Featured Games', tag: 'End-to-End Ownership', icon: '🎯' },
  { value: 5, suffix: '', label: 'Studios & Teams Mentored', tag: 'Leadership', icon: '🏢' },
]

export const recruiterPillars = [
  {
    icon: 'Rocket',
    title: '100% Solo-to-Store Execution',
    text: 'Every featured Google Play title below was engineered solo for studio release — owning architecture, gameplay, physics, UI/UX, optimization, monetization, and store builds.',
  },
  {
    icon: 'Gauge',
    title: '60 FPS Low-End Optimization',
    text: 'Deep Unity Profiler, Frame Debugger, memory/GC spike elimination, draw-call batching, and ANR/Crashlytics tuning so games stay smooth on budget devices.',
  },
  {
    icon: 'TrendingUp',
    title: 'Revenue, Mediation & ROAS',
    text: 'Hands-on eCPM and LTV engineering across AdMob, AppLovin MAX & Unity Ads mediation, IAP systems, Remote Config, and Singular/Tenjin funnel analytics.',
  },
  {
    icon: 'Bot',
    title: 'Gemini Backend & Claude Agentic AI',
    text: 'Production Gemini AI backends (Firebase AI Logic) for intelligent in-app experiences, paired with Claude AI agentic workflows for rapid, high-quality C# delivery.',
  },
] as const

export const consoleLines = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'Saghar Siddique — Senior Unity Game Developer @ Bleeding Edge Studio' },
  { type: 'cmd', text: 'cat ownership.log' },
  { type: 'out', text: '100% solo-engineered studio titles · 3M+ players across racing, sports, sim & puzzle' },
  { type: 'cmd', text: 'Debug.Log(architecture);' },
  { type: 'out', text: 'SOLID C# · UniTask · UI Toolkit · URP · 60 FPS low-end mobile optimization' },
  { type: 'cmd', text: 'Debug.Log(aiAndCloud);' },
  { type: 'out', text: 'Gemini AI Backend (Firebase AI Logic) · Claude AI Agentic Workflows · Full-Stack Firebase' },
  { type: 'warn', text: 'Ready to ship your next hit title from prototype to global launch 🚀' },
] as const

export const skills = [
  {
    title: 'Core Engine & C# Architecture',
    badge: 'Architecture & Patterns',
    icon: 'Code2',
    items: [
      'C# (.NET / Async)',
      'Unity (2D & 3D)',
      'C++',
      'SOLID Principles',
      'Design Patterns (MVC/MVP, State Machine, Observer, Command, Factory)',
      'ScriptableObjects Architecture',
      'Dependency Injection',
      'UniTask & Async/Await',
      'Clean Modular Code',
    ],
    wide: true,
  },
  {
    title: 'AI Engineering & Agentic Workflows',
    badge: 'Gemini & Claude AI',
    icon: 'Bot',
    items: [
      'Claude AI Agentic Workflows',
      'Gemini AI Backend',
      'Firebase AI Logic',
      'AI Companion & Voice/Chat Systems',
      'AI-Assisted Rapid Prototyping',
      'Prompt & Context Engineering',
    ],
    wide: false,
  },
  {
    title: 'Gameplay, Physics & UI Systems',
    badge: 'Gameplay & Feel',
    icon: 'Gamepad2',
    items: [
      'Unity UI Toolkit',
      'uGUI & Custom Charts',
      'Custom Vehicle & WheelCollider Physics',
      'Rigidbody, Joints & Ragdoll Physics',
      'Animator, Blend Trees & Timeline',
      'Cinemachine',
      'New Input System',
      'NavMesh & AI Behaviour',
      'DOTween & Game Polish',
      'Addressables & Object Pooling',
    ],
    wide: true,
  },
  {
    title: 'Graphics, Shaders & Performance',
    badge: '60 FPS & Profiling',
    icon: 'Gauge',
    items: [
      'URP (Universal Render Pipeline)',
      'Shader Graph',
      'Unity Profiler & Frame Debugger',
      'Memory & GC Spike Elimination',
      'Draw-Call Batching & GPU Instancing',
      'LOD, Lightmapping & Occlusion Culling',
    ],
    wide: false,
  },
  {
    title: 'Backend, Cloud & Security',
    badge: 'Full-Stack Firebase',
    icon: 'Flame',
    items: [
      'Firebase Auth (Email, Google, Guest Linking)',
      'Cloud Firestore',
      'Realtime Database',
      'Firebase Remote Config',
      'Firebase App Check',
      'REST APIs & JSON Serialization',
    ],
    wide: false,
  },
  {
    title: 'Monetization, Attribution & Delivery',
    badge: 'Revenue & Leadership',
    icon: 'Coins',
    items: [
      'Google AdMob',
      'AppLovin MAX',
      'Unity Ads',
      'Waterfall & Bidding Mediation',
      'In-App Purchases (IAP)',
      'Singular & Tenjin Attribution',
      'Firebase Analytics & Crashlytics',
      'ROAS, LTV & Retention Funnels',
      'Google Play Console (AAB, ANR Reduction)',
      'Git, Code Review & Team Mentoring',
    ],
    wide: true,
  },
] as const

export const marquee = [
  'Unity 3D/2D',
  'C# Architecture',
  'Claude AI Agentic Workflows',
  'Gemini AI Backend',
  'UniTask',
  'UI Toolkit',
  'Shader Graph',
  'URP',
  'Firebase Full-Stack',
  'AppLovin MAX',
  'Google AdMob',
  'Unity Ads & IAP',
  'Singular & Tenjin',
  '60 FPS Profiling',
  'Addressables',
  'DOTween',
]

export type Category = 'Puzzle' | 'Racing' | 'Sports' | 'Simulation'

export interface Project {
  slug: string
  title: string
  category: Category
  ownership: string
  url: string
  rating: string
  downloads: string
  tagline: string
  description: string
  role: string[]
  tech: string[]
  shots: number
  portrait?: boolean
  accent: string
}

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`

export const projects: Project[] = [
  {
    slug: 'bike-racing',
    title: 'Bike Games: Bike Racing',
    category: 'Racing',
    ownership: 'Solo Developer · End-to-End',
    url: play('com.bike.game.bike.racing.games'),
    rating: '4.1',
    downloads: '1M+',
    tagline: '1M+ download motorbike & wheelie stunt racer built solo.',
    description:
      'Commercial motorbike racing and wheelie stunt game inspired by "Mundo do Grau" street riding — engineered 100% solo for studio release and scaled past 1M+ Google Play downloads with responsive touch controls, traffic AI, and bike customization.',
    role: [
      'Solo-architected the entire game from blank project to 1M+ Play Store release',
      'Custom motorbike physics, wheelie balance & responsive mobile camera rig',
      'Procedural traffic systems, garage customization & Addressables asset loading',
      'Integrated Unity Ads mediation, In-App Purchases (IAP) & low-end FPS profiling',
    ],
    tech: ['Unity', 'C#', 'Custom Vehicle Physics', 'Addressables', 'Unity Ads', 'IAP'],
    shots: 4,
    accent: '#ef4444',
  },
  {
    slug: 'football',
    title: 'Football Games 2024: Real Goal',
    category: 'Sports',
    ownership: 'Solo Developer · End-to-End',
    url: play('com.cjump.modern.football.league.games'),
    rating: '3.3',
    downloads: '1M+',
    tagline: 'Full 3D football league & tournament game built solo (1M+ downloads).',
    description:
      'Action-packed 3D mobile football title featuring team selection, league progression, and tournament matches — developed solo end-to-end for studio publishing, reaching over 1M+ players globally with smooth frame rates across budget Android devices.',
    role: [
      'Built 100% solo — core match loop, stadium flow, menus & release pipeline',
      'Player locomotion, kicking/passing ball physics & Animator state machines',
      'Tactical AI team positioning, goalkeeper reactions & difficulty tuning',
      'AppLovin MAX ad mediation, Crashlytics stability & draw-call optimization',
    ],
    tech: ['Unity', 'C#', 'Animator & AI', 'Physics', 'AppLovin MAX', 'Crashlytics'],
    shots: 4,
    accent: '#3b82f6',
  },
  {
    slug: 'mom-twins',
    title: 'Pregnant Mom Twins Life Sim 3D',
    category: 'Simulation',
    ownership: 'Solo Developer · End-to-End',
    url: play('com.ZeroLoft.anime.mother.simulator.twin.babies.life'),
    rating: '3.8',
    downloads: '1M+',
    tagline: '1M+ download 3D family life simulator engineered solo.',
    description:
      '3D virtual family life simulator guiding players through story-driven daily missions, interactive home environments, and caretaking mini-games — built solo at ZeroLoft Games and scaled past 1M+ organic downloads.',
    role: [
      'Solo-developed complete mission progression, quest manager & save system',
      'Character animations, cutscenes, NavMesh navigation & interactive props',
      'Polished uGUI HUD, onboarding tutorial flow & mini-game mechanics',
      'Memory, texture & lightmap optimization for smooth budget-phone performance',
    ],
    tech: ['Unity', 'C#', 'Animator', 'NavMesh', 'uGUI', 'Firebase Analytics'],
    shots: 3,
    accent: '#ec4899',
  },
  {
    slug: 'onet-tile',
    title: 'Match Onet: Puzzle Tile Connect',
    category: 'Puzzle',
    ownership: 'Solo Developer · End-to-End',
    url: play('onet.tile.match.connect.link.puzzle'),
    rating: '4.3',
    downloads: '50K+',
    tagline: '4.3★ rated relaxing tile-connect puzzler built solo.',
    description:
      'High-retention Onet tile-matching puzzle game where players connect pairs within three path segments — crafted solo from algorithm design to UI polish, earning a 4.3★ rating and 50K+ downloads.',
    role: [
      'Solo-engineered the 3-turn pathfinding connect algorithm & solvable board generator',
      'Auto-shuffle deadlock detection, hint/booster economy & multi-theme skinning',
      'Zero-GC object pooling & snappy DOTween feedback for long puzzle sessions',
      'Firebase Analytics retention tracking & ad placement tuning',
    ],
    tech: ['Unity', 'C#', 'Pathfinding', 'uGUI', 'DOTween', 'Object Pooling', 'Firebase'],
    shots: 4,
    portrait: true,
    accent: '#22c55e',
  },
  {
    slug: 'screw-puzzle',
    title: 'Screw Puzzle: Wood Nut & Bolt',
    category: 'Puzzle',
    ownership: 'Solo Developer · End-to-End',
    url: play('com.screw.puzzle.nut.and.bolt.game'),
    rating: '4.1',
    downloads: '10K+',
    tagline: 'Tactile physics puzzle game engineered solo.',
    description:
      'Physics-driven wooden nut-and-bolt brain teaser where unscrewing bolts in sequence releases swinging, colliding planks — designed and coded solo with crisp tactile juice and scalable level authoring tools.',
    role: [
      'Solo-built core screw/hole collision validation & multi-layer plank physics',
      'Custom level editor workflow for rapid puzzle creation & difficulty balancing',
      'Tactile UI animations, haptics/audio juice with DOTween & UniTask async flows',
      'AdMob mediation integration, fast boot times & memory optimization',
    ],
    tech: ['Unity', 'C#', 'Physics 2D/3D', 'UniTask', 'DOTween', 'AdMob'],
    shots: 4,
    portrait: true,
    accent: '#c08552',
  },
  {
    slug: 'offroad-jeep',
    title: 'Offroad 4x4 Jeep Driving',
    category: 'Racing',
    ownership: 'Solo Developer · End-to-End',
    url: play('com.offroad.jeep.driving.games'),
    rating: '4.1',
    downloads: '1K+',
    tagline: 'Precision 4x4 terrain & suspension driving sim built solo.',
    description:
      'Level-based 4x4 off-road driving simulator tackling steep hills, mud, and rocky obstacle courses — engineered solo with tuned WheelCollider suspension, modern UI Toolkit menus, and mobile-optimized outdoor terrains.',
    role: [
      'Solo-developed 4x4 drivetrain, torque curves & WheelCollider suspension physics',
      'Checkpoint mission architecture, dynamic camera angles & vehicle unlocks',
      'Modern Unity UI Toolkit menus & UniTask asynchronous scene loading',
      'Terrain LOD, occlusion culling & shader optimization for stable mobile FPS',
    ],
    tech: ['Unity', 'C#', 'WheelColliders', 'UI Toolkit', 'UniTask', 'AdMob'],
    shots: 4,
    accent: '#f59e0b',
  },
]

export const experience = [
  {
    role: 'Senior Unity Game Developer',
    company: 'Bleeding Edge Studio',
    place: 'High Q Tower, Lahore',
    period: 'Nov 2023 — Present',
    current: true,
    points: [
      'Solo-architected and shipped simulation, action, and physics-puzzle 3D games end-to-end from prototype to Google Play release.',
      'Adopted Claude AI agentic workflows and clean SOLID / ScriptableObject patterns to accelerate prototyping, refactoring, and code quality.',
      'Migrated legacy UI screens to Unity UI Toolkit and replaced coroutines with UniTask, improving runtime performance and maintainability.',
      'Engineered ad mediation across Unity Ads, AdMob, and AppLovin MAX, refining placement strategy to boost eCPM and ARPU.',
      'Profiled CPU/GPU frame time, memory allocations, and load times across low-end and flagship devices.',
    ],
    highlight: {
      title: 'MoodSensor AI',
      badge: 'Completed',
      text: 'Architected and delivered a complete AI-driven mood-sensing Unity app reading face and voice input to recommend personalized games, with an AI Companion chat and mood-history insights. Built the full production stack: Gemini AI backend (Firebase AI Logic), Firebase Auth (Email, Google, Guest-to-Account linking), Cloud Firestore, App Check security, and uGUI custom analytics charts.',
    },
  },
  {
    role: 'Senior Unity Game Developer',
    company: 'Hazel Mobile',
    place: 'Bahria Town, Lahore',
    period: 'Sep 2022 — Oct 2023',
    points: [
      'Solo-developed casual, puzzle (tile-matching, bubble-shooter) and 3D construction simulation titles with polished gameplay loops and UI/UX.',
      'Cut draw calls, GC allocations, and asset memory footprint using Unity Profiler to achieve smooth 60 FPS on budget devices.',
      'Integrated Firebase Analytics & Crashlytics for stability monitoring and data-driven retention improvements.',
      'Mentored junior Unity developers on SOLID architecture, profiling, and clean coding standards.',
    ],
  },
  {
    role: 'Senior Unity Game Developer',
    company: 'Software Alliance',
    place: 'Johar Town, Lahore',
    period: 'Jul 2022 — Sep 2022',
    points: [
      'Engineered mission-based and open-terrain gameplay systems solo with balanced progression and difficulty curves.',
      'Streamlined cross-platform Android build pipelines and runtime performance optimizations.',
    ],
  },
  {
    role: 'Unity Game Developer',
    company: 'Ozi Technology',
    place: 'Arfa Kareem Tower, Lahore',
    period: 'Dec 2021 — May 2022',
    points: [
      'Built a multi-mode 3D racing title (Race, Time-Based, Checkpoint, Elimination & Championship) while balancing visual fidelity and mobile FPS.',
      'Supervised and mentored junior developers through milestone delivery and code reviews.',
    ],
  },
  {
    role: 'Junior Unity Game Developer',
    company: 'Zeroloft Games Studio',
    place: 'Johar Town, Lahore',
    period: 'Dec 2020 — Nov 2021',
    points: [
      'Delivered complete simulation, hyper-casual, shooting, fighting, and racing titles — including 1M+ download simulator releases.',
      'Built open-world environments, vehicle/character controllers, and responsive mobile UI systems.',
    ],
  },
]

export const education = {
  degree: 'BS Software Engineering',
  school: 'University of Gujrat',
  year: '2020',
  project: 'Final Year Project — "Death Digger", a 3D shooter with weapon attributes, enemy damage system and player UI.',
}

export const hobbies = ['📚 Reading', '🎮 Video Games', '✈️ Traveling']
