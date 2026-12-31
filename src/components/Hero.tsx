import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, CheckCircle2, Download, MapPin, Play } from 'lucide-react'
import { profile } from '../data'
import { scrollToId } from '../lib/scroll'
import { useTheme } from '../lib/theme'
import Magnetic from './Magnetic'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const HeroScene = lazy(() => import('./HeroScene'))

function RoleTicker({ start }: { start: boolean }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!start) return
    const id = window.setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2400)
    return () => window.clearInterval(id)
  }, [start])
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient font-semibold"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const letter = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: 0, transition: { delay: 0.15 + i * 0.035, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }),
}

const highlights = [
  '50+ Commercial Games Shipped',
  '60 FPS Low-End Optimization',
  'Gemini AI Backend & Claude Agentic Workflows',
]

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const theme = useTheme()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const state = ready ? 'show' : 'hidden'

  let idx = 0
  const renderWord = (w: string, className = '') => (
    <span aria-hidden="true" className={`block overflow-hidden ${className}`}>
      {w.split('').map((c) => (
        <motion.span key={idx} custom={idx++} variants={letter} initial="hidden" animate={state} className="inline-block">
          {c}
        </motion.span>
      ))}
    </span>
  )

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { delay: d, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-24 lg:pb-16 lg:pt-28">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-accent/15 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-accent-2/15 blur-[130px]" />

      <div className="container-wide relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-10">
        {/* Left-aligned Name & Value Proposition */}
        <motion.div style={{ y, opacity }} className="relative z-10 w-full text-left lg:max-w-[650px] xl:max-w-[720px]">
          <motion.div {...fade(0)} className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-xs font-medium backdrop-blur sm:text-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>Available for Senior Unity Roles · Remote / Relocation / Studio</span>
          </motion.div>

          <h1 aria-label={profile.name} className="font-display text-[clamp(2.85rem,7.2vw,6.75rem)] font-bold leading-[0.93] tracking-tight">
            {renderWord(profile.firstName)}
            {renderWord(profile.lastName, 'text-gradient pb-2')}
          </h1>

          <motion.p {...fade(0.55)} className="mt-5 text-lg text-muted sm:text-2xl">
            Senior <RoleTicker start={ready} />
          </motion.p>

          <motion.p {...fade(0.68)} className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            6+ years architecting and shipping <span className="font-semibold text-fg">50+ commercial Unity games</span> from prototype to Google Play launch — reaching{' '}
            <span className="font-semibold text-fg">100M+ players</span> with clean C# architecture, 60 FPS optimization, ad mediation, and{' '}
            <span className="font-semibold text-fg">Gemini &amp; Claude AI</span> integration.
          </motion.p>

          <motion.div {...fade(0.76)} className="mt-5 flex flex-wrap gap-2">
            {highlights.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-medium text-fg/90 backdrop-blur">
                <CheckCircle2 size={13} className="shrink-0 text-accent" />
                {item}
              </span>
            ))}
          </motion.div>

          {/* Unified CTA & Social Block — bottom bar matches exact width of top 2 buttons */}
          <div className="mt-8 flex w-full flex-col gap-3.5 sm:inline-flex sm:w-fit">
            <motion.div {...fade(0.85)} className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:items-center sm:gap-4">
              <Magnetic className="w-full sm:w-auto">
                <button
                  onClick={() => scrollToId('projects')}
                  className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full border border-transparent bg-accent px-4 py-3.5 text-[13px] font-semibold text-white shadow-[0_10px_40px_-10px_var(--accent)] sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                >
                  <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-accent to-accent-2 transition-transform duration-500 group-hover:translate-y-0" />
                  <Play size={16} className="relative shrink-0 fill-current" />
                  <span className="relative">View Games</span>
                </button>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <a
                  href={profile.resume}
                  download
                  className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/85 px-4 py-3.5 text-[13px] font-semibold backdrop-blur transition-colors hover:border-accent sm:w-auto sm:px-7 sm:py-4 sm:text-base"
                >
                  <Download size={16} className="shrink-0" /> Download Resume
                </a>
              </Magnetic>
            </motion.div>

            <motion.div
              {...fade(0.98)}
              className="flex w-full items-center justify-between gap-2 rounded-2xl border border-line bg-surface/75 px-3.5 py-2 text-xs text-muted backdrop-blur sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin size={15} className="shrink-0 text-accent" />
                <span>
                  Lahore<span className="hidden min-[430px]:inline">, Pakistan</span>
                </span>
              </span>

              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg text-[19px] text-fg/85 transition-all hover:border-accent hover:text-accent sm:h-10 sm:w-10"
                >
                  <GithubIcon />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg text-[19px] text-fg/85 transition-all hover:border-accent hover:text-accent sm:h-10 sm:w-10"
                >
                  <LinkedinIcon />
                </a>
                <button
                  onClick={() => scrollToId('contact')}
                  className="ml-1 inline-flex h-11 items-center gap-1 rounded-xl px-2.5 font-semibold text-fg transition-colors hover:text-accent sm:h-10"
                >
                  <span className="hidden sm:inline">Hire / </span>Contact <ArrowUpRight size={15} />
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right-aligned Interactive 3D Ring Model — responsive & uncut on every device */}
        <div className="relative w-full sm:mx-auto sm:max-w-[520px] lg:mx-0 lg:ml-auto lg:w-[46%] lg:max-w-[680px]">
          <motion.div
            style={{ scale: sceneScale }}
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.1, delay: 0.25 }}
            className="h-[300px] w-full sm:h-[380px] lg:h-[540px] xl:h-[600px]"
          >
            <Suspense fallback={null}>{ready && <HeroScene dark={theme === 'dark'} active={inView} />}</Suspense>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollToId('about')}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.3 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted lg:flex"
        aria-label="Scroll down"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-line pt-1.5">
          <motion.span className="h-2 w-1 rounded-full bg-accent" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} />
        </span>
        Scroll
      </motion.button>
    </section>
  )
}
