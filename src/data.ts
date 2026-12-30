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
  roles: ['Unity Game Developer', 'Gameplay Programmer', 'Performance Optimizer', 'Firebase Integrator', 'Team Mentor'],
  summary:
    'Senior Unity Game Developer with 5+ years of experience building high-quality, multi-platform games. Proficient in C#, Unity, UniTask, Shader Graph and Unity UI Toolkit, with a strong focus on performance optimization, scalable architecture and clean code.',
}

export const stats = [
  { value: 5, suffix: '+', label: 'Years Experience', icon: '⏱️' },
  { value: 3, suffix: 'M+', label: 'Player Downloads', icon: '📈' },
  { value: 5, suffix: '', label: 'Game Studios', icon: '🏢' },
  { value: 6, suffix: '', label: 'Live Titles Featured', icon: '🎮' },
]

export const consoleLines = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'Saghar Siddique — Senior Unity Game Developer @ Bleeding Edge Studio' },
  { type: 'cmd', text: 'cat experience.log' },
  { type: 'out', text: '5+ years · simulation, racing, sports, puzzle & hyper-casual titles' },
  { type: 'cmd', text: 'Debug.Log(focus);' },
  { type: 'out', text: 'Performance optimization · scalable architecture · clean code' },
  { type: 'cmd', text: 'Debug.Log(extras);' },
  { type: 'out', text: 'Full-stack Firebase · Gemini AI · Ad mediation · Mentoring teams' },
  { type: 'warn', text: 'Warning: highly addicted to shipping polished games 🎮' },
] as const

export const skills = [
  {
    title: 'Languages & Engine',
    icon: 'Code2',
    items: ['C#', 'Unity', 'C++'],
    wide: false,
  },
  {
    title: 'Unity Development',
    icon: 'Gamepad2',
    items: ['UniTask', 'Shader Graph', 'UI Toolkit', 'uGUI', 'Unity Profiler', 'Animator', 'DOTween', 'Object Pooling', 'Addressables', 'Physics / Rigidbody'],
    wide: true,
  },
  {
    title: 'Backend & Firebase',
    icon: 'Flame',
    items: ['Firebase Auth', 'Cloud Firestore', 'Realtime Database', 'Firebase AI Logic (Gemini)', 'App Check', 'Analytics', 'Crashlytics', 'REST APIs'],
    wide: true,
  },
  {
    title: 'Monetization',
    icon: 'Coins',
    items: ['Google AdMob', 'AppLovin MAX', 'Unity Ads', 'Mediation', 'In-App Purchases'],
    wide: false,
  },
  {
    title: 'Attribution & Analytics',
    icon: 'BarChart3',
    items: ['Singular', 'Tenjin', 'ROAS & LTV', 'Funnels & Retention', 'Event Tracking'],
    wide: false,
  },
  {
    title: 'Core Practices',
    icon: 'Gauge',
    items: ['Performance Optimization', 'Memory / Draw-call Profiling', 'UI/UX Design', 'Git', 'Code Review', 'Mentoring'],
    wide: true,
  },
] as const

export const marquee = [
  'Unity', 'C#', 'UniTask', 'Shader Graph', 'UI Toolkit', 'DOTween', 'Addressables', 'Firebase', 'Gemini AI',
  'AdMob', 'AppLovin MAX', 'Unity Ads', 'IAP', 'Crashlytics', 'Profiler', 'Git',
]

export type Category = 'Puzzle' | 'Racing' | 'Sports' | 'Simulation'

export interface Project {
  slug: string
  title: string
  category: Category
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
    slug: 'screw-puzzle',
    title: 'Screw Puzzle: Wood Nut & Bolt',
    category: 'Puzzle',
    url: play('com.screw.puzzle.nut.and.bolt.game'),
    rating: '4.1',
    downloads: '10K+',
    tagline: 'Physics-driven brain teaser with satisfying unscrew mechanics.',
    description:
      'A wooden nut-and-bolt puzzle where players unscrew bolts in the right order to free planks that fall with realistic physics. Built around tight, tactile feedback and a smooth difficulty curve.',
    role: ['Core puzzle mechanics & level flow', 'Rigidbody / joint-based plank physics', 'UI, juice & DOTween animations', 'Ad mediation & performance tuning'],
    tech: ['Unity', 'C#', 'Physics 2D/3D', 'DOTween', 'AdMob', 'UniTask'],
    shots: 4,
    portrait: true,
    accent: '#c08552',
  },
  {
    slug: 'onet-tile',
    title: 'Match Onet: Puzzle Tile Connect',
    category: 'Puzzle',
    url: play('onet.tile.match.connect.link.puzzle'),
    rating: '4.3',
    downloads: '50K+',
    tagline: 'Relaxing tile-connect puzzler with multiple themes.',
    description:
      'Classic Onet-style tile matching: find pairs and connect them with a path of up to three lines. Multiple visual themes, boosters and a calm, polished UX tuned for long sessions.',
    role: ['Path-finding connect algorithm', 'Board generation & shuffle logic', 'Themes, boosters & progression', 'Low-end device optimization'],
    tech: ['Unity', 'C#', 'uGUI', 'DOTween', 'Object Pooling', 'Firebase Analytics'],
    shots: 4,
    portrait: true,
    accent: '#22c55e',
  },
  {
    slug: 'football',
    title: 'Football Games 2024: Real Goal',
    category: 'Sports',
    url: play('com.cjump.modern.football.league.games'),
    rating: '3.3',
    downloads: '1M+',
    tagline: 'Action-packed football with league and tournament modes.',
    description:
      'A full football experience with team selection, league progression and arcade-style matches. Focused on responsive controls, believable ball physics and smooth frame rate across devices.',
    role: ['Player controls & ball physics', 'AI team behaviour', 'Match flow & league systems', 'Profiling for stable FPS'],
    tech: ['Unity', 'C#', 'Animator', 'Physics', 'AppLovin MAX', 'Crashlytics'],
    shots: 4,
    accent: '#3b82f6',
  },
  {
    slug: 'bike-racing',
    title: 'Bike Games: Bike Racing',
    category: 'Racing',
    url: play('com.bike.game.bike.racing.games'),
    rating: '4.1',
    downloads: '1M+',
    tagline: 'Wheelie-focused motorbike riding in open streets.',
    description:
      'Motorbike racing and stunt game inspired by "Mundo do Grau" culture — wheelies, traffic weaving and customizable bikes, with a physics model tuned to feel great on touch controls.',
    role: ['Bike physics & wheelie balance', 'Camera & control feel', 'Traffic & environment systems', 'Monetization & IAP'],
    tech: ['Unity', 'C#', 'Vehicle Physics', 'Addressables', 'Unity Ads', 'IAP'],
    shots: 4,
    accent: '#ef4444',
  },
  {
    slug: 'offroad-jeep',
    title: 'Offroad 4x4 Jeep Driving',
    category: 'Racing',
    url: play('com.offroad.jeep.driving.games'),
    rating: '4.1',
    downloads: '1K+',
    tagline: 'Level-based off-road driving across rugged terrain.',
    description:
      'Take powerful 4x4 jeeps over steep hills, mud and rocky trails. Level-based missions with realistic suspension and terrain interaction built for mobile performance.',
    role: ['Wheel-collider suspension tuning', 'Mission & level design systems', 'Terrain & environment optimization', 'UI Toolkit menus'],
    tech: ['Unity', 'C#', 'Wheel Colliders', 'UI Toolkit', 'UniTask', 'AdMob'],
    shots: 4,
    accent: '#f59e0b',
  },
  {
    slug: 'mom-twins',
    title: 'Pregnant Mom Twins Life Sim 3D',
    category: 'Simulation',
    url: play('com.ZeroLoft.anime.mother.simulator.twin.babies.life'),
    rating: '3.8',
    downloads: '1M+',
    tagline: 'Virtual family life simulator played by millions.',
    description:
      'A 3D family life simulator where players care for twin babies through daily routines and mini-games. Built at ZeroLoft Games — one of the titles that reached 1M+ downloads.',
    role: ['Simulation gameplay & daily tasks', 'Character animation & interactions', 'Mini-games & UI/UX', 'Cross-device optimization'],
    tech: ['Unity', 'C#', 'Animator', 'NavMesh', 'uGUI', 'Firebase'],
    shots: 3,
    accent: '#ec4899',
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
      'Migrated legacy UI screens to Unity UI Toolkit, improving scalability, maintainability and editor workflow.',
      'Designed ad mediation across Unity Ads, AdMob and MAX, refining placement strategy to improve eCPM and revenue.',
      'Replaced coroutines with UniTask for cleaner async code and better runtime performance.',
      'Built simulation, action and puzzle 3D games with realistic physics and dynamic environments.',
      'Profiled frame rate, memory and load times across a wide range of devices.',
    ],
    highlight: {
      title: 'MoodSensor AI (in development)',
      text: 'AI-driven mood-sensing app reading face & voice to recommend games, with an AI Companion chat. Owns the full Firebase stack — Auth, Firestore, Firebase AI Logic (Gemini), App Check — plus uGUI front end & custom charts.',
    },
  },
  {
    role: 'Senior Unity Game Developer',
    company: 'Hazel Mobile',
    place: 'Bahria Town, Lahore',
    period: 'Sep 2022 — Oct 2023',
    points: [
      'Built casual & puzzle games (tile-matching, bubble-shooter) with addictive loops and polished UI/UX.',
      'Developed 3D simulation systems with realistic machinery controls (construction simulator).',
      'Optimized asset pipelines and draw calls for smoother gameplay on low-end devices.',
      'Mentored junior developers on Unity best practices and clean code.',
    ],
  },
  {
    role: 'Senior Unity Game Developer',
    company: 'Software Alliance',
    place: 'Johar Town, Lahore',
    period: 'Jul 2022 — Sep 2022',
    points: [
      'Designed mission-based and open-terrain gameplay mechanics.',
      'Balanced difficulty curves and built efficient cross-platform build pipelines.',
    ],
  },
  {
    role: 'Unity Game Developer',
    company: 'Ozi Technology',
    place: 'Arfa Kareem Tower, Lahore',
    period: 'Dec 2021 — May 2022',
    points: [
      'Supervised and mentored a team of junior developers.',
      'Developed a multi-mode racing game: Race, Time-Based, Checkpoint, Elimination & Championship.',
    ],
  },
  {
    role: 'Junior Unity Game Developer',
    company: 'Zeroloft Games Studio',
    place: 'Johar Town, Lahore',
    period: 'Dec 2020 — Nov 2021',
    points: [
      'Built simulation, hyper-casual, shooting, fighting and racing games across genres.',
      'Developed open-world systems with expansive environments and dynamic gameplay.',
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
