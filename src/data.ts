// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Saghar Siddique',
  firstName: 'Saghar',
  lastName: 'Siddique',
  title: 'Senior Unity Game Developer',
  location: 'Lahore, Punjab, Pakistan',
  email: 'muhammadsaghar169@gmail.com',
  // Optional: paste a free key from https://web3forms.com or form ID from https://formspree.io for silent in-page delivery
  web3formsKey: '855f9259-6a20-47b0-b0d8-87c09c065ec4',
  formspreeId: '',
  github: 'https://github.com/saghardev',
  linkedin: 'https://www.linkedin.com/in/saghar-siddique-%F0%9F%87%B5%F0%9F%87%B8-b3483a1ba',
  resume: '/Saghar-Siddique-Resume.pdf',
  roles: [
    'Unity Game Developer',
    'Gameplay & Systems Architect',
    'Performance & 60 FPS Specialist',
    'Gemini & Claude AI Integrator',
    'Full-Stack Mobile Game Engineer',
  ],
  summary:
    'Senior Unity Game Developer with 6+ years of experience architecting and shipping 50+ commercial mobile games reaching 100M+ players worldwide. Proficient in C#, clean SOLID architecture, UniTask, Shader Graph, UI Toolkit, full-stack Firebase with Gemini AI backends, and Claude AI agentic development workflows.',
}

export const stats = [
  { value: 6, suffix: '+', label: 'Years Unity Experience', tag: 'Senior Engineer', icon: '⏱️' },
  { value: 50, suffix: '+', label: 'Games & Projects Built', tag: 'Full Lifecycle', icon: '🎮' },
  { value: 100, suffix: 'M+', label: 'Google Play Downloads', tag: 'Global Reach', icon: '📈' },
  { value: 7, suffix: '+', label: 'Game Genres Shipped', tag: 'Multi-Genre Mastery', icon: '🎯' },
]

export const recruiterPillars = [
  {
    icon: 'Rocket',
    title: 'End-to-End Game Ownership',
    text: '6+ years owning complete Unity client engineering across 50+ commercial titles — from C# architecture, gameplay, and physics to UI/UX, monetization, and Google Play release.',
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
  { type: 'cmd', text: 'cat career.log' },
  { type: 'out', text: '6+ years · 50+ commercial games delivered · 100M+ players across FPS, sim, racing, idle, board & puzzle' },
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
    badge: 'Multi-Genre Systems',
    icon: 'Gamepad2',
    items: [
      'Unity UI Toolkit',
      'uGUI & Custom Charts',
      'FPS Combat, Weapon & Cover AI',
      'Custom Vehicle & WheelCollider Physics',
      'Idle Tycoon & Economy Progression',
      'Turn-Based Board & Pathfinding Logic',
      'Rigidbody, Joints & Ragdoll Physics',
      'Animator, Blend Trees & Cinemachine',
      'NavMesh & AI Behaviour',
      'DOTween, Addressables & Object Pooling',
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
    title: 'Monetization, Attribution & Release',
    badge: 'Monetization & Release',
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
      'Git, Custom Editor Tooling & Code Review',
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

export type Category = 'Action & FPS' | 'Simulation & Idle' | 'Racing & Sports' | 'Puzzle & Board'

export interface Project {
  slug: string
  title: string
  category: Category
  url: string
  rating?: string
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
    slug: 'commando-mission',
    title: 'FPS Commando Shooting Games',
    category: 'Action & FPS',
    url: play('com.sgs.antiterrorism.counterattack.commandomissiongame'),
    rating: '4.3',
    downloads: '100M+',
    tagline: '100M+ download 4.3★ offline tactical FPS commando shooter.',
    description:
      'Mega-hit offline first-person tactical commando shooter featuring modern weapon arsenals, multi-map combat missions, and responsive mobile gunplay — optimized for ultra-fast loading and smooth 60 FPS across budget Android devices.',
    role: [
      'FPS weapon handling, recoil/ballistics, ADS aiming & reload state machines',
      'Tactical enemy AI combat states, patrol/attack NavMesh & hit-reaction physics',
      'Mission progression, weapon shop economy, ad mediation & IAP monetization',
      'Aggressive draw-call, lightmap & memory profiling for 100M+ global device reach',
    ],
    tech: ['Unity', 'C#', 'FPS Combat & AI', 'NavMesh', 'Profiler', 'AppLovin MAX', 'IAP'],
    shots: 4,
    accent: '#dc2626',
  },
  {
    slug: 'pregnant-mom-3d',
    title: 'Pregnant Mother Family Life',
    category: 'Simulation & Idle',
    url: play('com.ZeroLoft.anime.pregnant.mother.simulator3d'),
    rating: '3.2',
    downloads: '5M+',
    tagline: '5M+ download 3D story-driven virtual family life simulator.',
    description:
      'Expansive 3D virtual family simulator guiding players through chapter-based daily life quests, interactive household mechanics, and cutscenes — scaled past 5M+ downloads on Google Play.',
    role: [
      'Chapter-based quest architecture, timeline cutscenes & persistent progress saves',
      '3D character controllers, interactive household props & Animator blend trees',
      'Intuitive touch HUD, objective waypoints & player onboarding flows',
      'Asset pipeline compression and low-RAM optimization for broad mobile compatibility',
    ],
    tech: ['Unity', 'C#', 'Animator', 'Timeline', 'uGUI', 'AdMob', 'Firebase'],
    shots: 4,
    accent: '#db2777',
  },
  {
    slug: 'bike-racing',
    title: 'Bike Games: Bike Racing',
    category: 'Racing & Sports',
    url: play('com.bike.game.bike.racing.games'),
    rating: '4.1',
    downloads: '1M+',
    tagline: '1M+ download motorbike & wheelie stunt racer.',
    description:
      'Commercial motorbike racing and wheelie stunt game inspired by "Mundo do Grau" street riding — scaled past 1M+ downloads with responsive touch controls, traffic AI, and bike customization.',
    role: [
      'Architected full game client from initial project structure to 1M+ Play Store release',
      'Custom motorbike physics, wheelie balance & responsive mobile camera rig',
      'Procedural traffic systems, garage customization & Addressables asset loading',
      'Integrated Unity Ads mediation, In-App Purchases (IAP) & low-end FPS profiling',
    ],
    tech: ['Unity', 'C#', 'Custom Vehicle Physics', 'Addressables', 'Unity Ads', 'IAP'],
    shots: 4,
    accent: '#ef4444',
  },
  {
    slug: 'ludo-world',
    title: 'Ludo World: Fun Dice Game',
    category: 'Puzzle & Board',
    url: play('com.ludo.world.fun.dice.game'),
    rating: '3.9',
    downloads: '1M+',
    tagline: '1M+ download classic Ludo & Parchis board game.',
    description:
      'Polished mobile adaptation of classic Ludo / Parchis supporting multi-player turn modes, smart bot opponents, dice probability fairness, and crisp DOTween token animations — played by 1M+ users.',
    role: [
      'Turn-based finite state machine, board rule validation & token capture logic',
      'Heuristic AI opponents for offline 2-player & 4-player match modes',
      'Snappy dice physics/animations, reward loops & social match UI polish',
      'Analytics event funnels, crash-free stability & ad monetization tuning',
    ],
    tech: ['Unity', 'C#', 'State Machines', 'Board AI', 'DOTween', 'uGUI', 'AdMob'],
    shots: 4,
    portrait: true,
    accent: '#eab308',
  },
  {
    slug: 'football',
    title: 'Football Games 2024: Real Goal',
    category: 'Racing & Sports',
    url: play('com.cjump.modern.football.league.games'),
    rating: '3.3',
    downloads: '1M+',
    tagline: 'Full 3D football league & tournament game (1M+ downloads).',
    description:
      'Action-packed 3D mobile football title featuring team selection, league progression, and tournament matches — reaching over 1M+ players globally with smooth frame rates across budget Android devices.',
    role: [
      'Engineered core match loop, stadium flow, menus & Android release pipeline',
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
    category: 'Simulation & Idle',
    url: play('com.ZeroLoft.anime.mother.simulator.twin.babies.life'),
    rating: '3.8',
    downloads: '1M+',
    tagline: '1M+ download 3D virtual family life simulator.',
    description:
      '3D virtual family life simulator guiding players through story-driven daily missions, interactive home environments, and caretaking mini-games — delivered at ZeroLoft Games and scaled past 1M+ organic downloads.',
    role: [
      'Developed complete mission progression, quest manager & persistent save system',
      'Character animations, cutscenes, NavMesh navigation & interactive props',
      'Polished uGUI HUD, onboarding tutorial flow & mini-game mechanics',
      'Memory, texture & lightmap optimization for smooth budget-phone performance',
    ],
    tech: ['Unity', 'C#', 'Animator', 'NavMesh', 'uGUI', 'Firebase Analytics'],
    shots: 3,
    accent: '#ec4899',
  },
  {
    slug: 'cover-strike',
    title: 'Cover Shooter Game: Gun Games',
    category: 'Action & FPS',
    url: play('cs.cover.strike.gun.shooting.games.offline'),
    rating: '4.3',
    downloads: '500K+',
    tagline: '4.3★ rated 500K+ download tactical cover-based squad shooter.',
    description:
      'Third- and first-person tactical cover shooter challenging players to defend bases across escalating enemy waves — achieving a strong 4.3★ player rating and 500K+ downloads.',
    role: [
      'Dynamic cover-snapping mechanics, peek-and-fire controls & weapon switching',
      'Squad & enemy wave spawner, flanking AI behaviours & destructible cover feedback',
      'Loadout upgrade economy, daily rewards & rewarded ad placements',
      'GPU instancing, pooled projectiles/VFX & GC-free combat loop optimization',
    ],
    tech: ['Unity', 'C#', 'Cover Shooter AI', 'Object Pooling', 'Unity Ads', 'Crashlytics'],
    shots: 4,
    accent: '#f97316',
  },
  {
    slug: 'desert-oasis',
    title: 'Desert Oasis: Idle Farm Sim',
    category: 'Simulation & Idle',
    url: play('com.desert.oasis.idle.farm.sim.game'),
    rating: '3.4',
    downloads: '100K+',
    tagline: '100K+ download relaxing idle farming & oasis tycoon sim.',
    description:
      'Addictive idle farming and resource management game where players cultivate desert land, automate worker helpers, upgrade production facilities, and expand an agricultural empire.',
    role: [
      'Idle resource economy, facility upgrade curves & offline earnings calculation',
      'Autonomous AI farm helpers, crop growth timers & harvest stacking mechanics',
      'Satisfying floating-item collection juice with zero-GC object pooling & DOTween',
      'Rewarded booster monetization, retention analytics & smooth battery-friendly FPS',
    ],
    tech: ['Unity', 'C#', 'Idle Economy', 'AI Workers', 'Object Pooling', 'DOTween', 'MAX'],
    shots: 4,
    portrait: true,
    accent: '#10b981',
  },
  {
    slug: 'onet-tile',
    title: 'Match Onet: Puzzle Tile Connect',
    category: 'Puzzle & Board',
    url: play('onet.tile.match.connect.link.puzzle'),
    rating: '4.3',
    downloads: '50K+',
    tagline: '4.3★ rated 50K+ download relaxing tile-connect puzzle game.',
    description:
      'High-retention Onet tile-matching puzzle game where players connect pairs within three path segments — crafted from pathfinding algorithm design to UI polish, earning a 4.3★ rating and 50K+ downloads.',
    role: [
      'Engineered the 3-turn pathfinding connect algorithm & solvable board generator',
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
    slug: 'city-construction',
    title: 'City Construction Sim Truck 3D',
    category: 'Simulation & Idle',
    url: play('com.cbs.city.construction.simulator.games.forklift.sim.truck'),
    downloads: '50K+',
    tagline: '50K+ download heavy machinery, forklift & truck simulator.',
    description:
      'Immersive 3D heavy-machinery construction simulator letting players operate excavators, forklifts, cranes, and dump trucks across multi-stage urban construction missions.',
    role: [
      'Articulated hydraulic arm/forklift controls & heavy-vehicle WheelCollider physics',
      'Multi-vehicle switching architecture, cargo physics & precision parking zones',
      'Open-city environment streaming, baked lighting & draw-call batching',
      'UI controls customization (steering wheel, tilt, buttons) & ad mediation',
    ],
    tech: ['Unity', 'C#', 'Heavy Vehicle Physics', 'Joints & Hydraulics', 'URP', 'AdMob'],
    shots: 4,
    accent: '#f59e0b',
  },
  {
    slug: 'screw-puzzle',
    title: 'Screw Puzzle: Wood Nut & Bolt',
    category: 'Puzzle & Board',
    url: play('com.screw.puzzle.nut.and.bolt.game'),
    rating: '4.1',
    downloads: '10K+',
    tagline: '4.1★ rated tactile physics-driven wood nut & bolt puzzler.',
    description:
      'Physics-driven wooden nut-and-bolt brain teaser where unscrewing bolts in sequence releases swinging, colliding planks — built around crisp tactile juice and scalable level authoring tools.',
    role: [
      'Built core screw/hole collision validation & multi-layer plank physics',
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
    category: 'Racing & Sports',
    url: play('com.offroad.jeep.driving.games'),
    rating: '4.1',
    downloads: '1K+',
    tagline: '4.1★ precision 4x4 terrain & suspension driving simulator.',
    description:
      'Level-based 4x4 off-road driving simulator tackling steep hills, mud, and rocky obstacle courses — engineered with tuned WheelCollider suspension, modern UI Toolkit menus, and mobile-optimized outdoor terrains.',
    role: [
      'Developed 4x4 drivetrain, torque curves & WheelCollider suspension physics',
      'Checkpoint mission architecture, dynamic camera angles & vehicle unlocks',
      'Modern Unity UI Toolkit menus & UniTask asynchronous scene loading',
      'Terrain LOD, occlusion culling & shader optimization for stable mobile FPS',
    ],
    tech: ['Unity', 'C#', 'WheelColliders', 'UI Toolkit', 'UniTask', 'AdMob'],
    shots: 4,
    accent: '#d97706',
  },
  {
    slug: 'survivor-hustle',
    title: 'Survivor Hustle',
    category: 'Action & FPS',
    url: play('com.cj.survivor.hustle.game'),
    downloads: '100+',
    tagline: 'Fast-paced horde-survival action roguelite shooter.',
    description:
      'Top-down horde-survival action roguelite where players dash through alien swarms, stack roguelite weapon/skill upgrades, and battle bosses in high-entity combat arenas.',
    role: [
      'High-count enemy swarm spawning, spatial avoidance & zero-GC projectile pooling',
      'Modular ScriptableObject skill/weapon upgrade tree & wave progression curves',
      'One-thumb virtual joystick responsiveness, damage numbers & screen-shake juice',
      'Performance profiling to keep hundreds of active enemies smooth on mobile',
    ],
    tech: ['Unity', 'C#', 'ScriptableObjects', 'Object Pooling', 'UniTask', 'DOTween'],
    shots: 4,
    portrait: true,
    accent: '#8b5cf6',
  },
  {
    slug: 'happy-run',
    title: 'Color Gate Shot: Ball Shooter',
    category: 'Puzzle & Board',
    url: play('com.circle.happy.run'),
    downloads: 'New',
    tagline: 'One-finger drag-and-aim color-matching arcade ball shooter.',
    description:
      'Hyper-responsive one-finger arcade puzzler where players pull back to aim trajectory lines and fire balls through rotating color-matched ring gates to build combo streaks.',
    role: [
      'Slingshot drag-to-aim trajectory preview & precision color-segment collision detection',
      'Procedural rotating gate patterns, streak multipliers & dynamic speed scaling',
      'Minimalist 60 FPS shader/particle feedback & instant restart game loop',
      'Lightweight build size optimization & clean modular C# architecture',
    ],
    tech: ['Unity', 'C#', '2D/3D Arcade Physics', 'Shader Graph', 'DOTween'],
    shots: 4,
    portrait: true,
    accent: '#06b6d4',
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
      'Architected and shipped simulation, action, and physics-puzzle 3D games end-to-end from prototype to Google Play release.',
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
      'Developed action/FPS shooters, casual puzzle titles, and 3D construction simulators end-to-end with high-retention gameplay loops and polished UI/UX.',
      'Cut draw calls, GC allocations, and asset memory footprint using Unity Profiler to achieve smooth 60 FPS on budget devices.',
      'Integrated Firebase Analytics & Crashlytics for stability monitoring and data-driven retention improvements.',
      'Collaborated on code reviews, SOLID architecture standards, and profiling best practices.',
    ],
  },
  {
    role: 'Senior Unity Game Developer',
    company: 'Software Alliance',
    place: 'Johar Town, Lahore',
    period: 'Jul 2022 — Sep 2022',
    points: [
      'Engineered mission-based and open-terrain gameplay systems with balanced progression and difficulty curves.',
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
      'Supported junior developers through milestone delivery, debugging, and code reviews.',
    ],
  },
  {
    role: 'Junior Unity Game Developer',
    company: 'Zeroloft Games Studio',
    place: 'Johar Town, Lahore',
    period: 'Dec 2020 — Nov 2021',
    points: [
      'Delivered complete simulation, hyper-casual, shooting, fighting, and racing titles — including multi-million-download simulator releases.',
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
