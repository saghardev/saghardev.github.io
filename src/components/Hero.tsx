import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Download, MapPin, Play } from 'lucide-react'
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

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const theme = useTheme()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.75])
  const state = ready ? 'show' : 'hidden'

  let idx = 0
  const renderWord = (w: string, className = '') => (
    <span className={`block overflow-hidden ${className}`}>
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
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-accent-2/15 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <motion.div style={{ y, opacity }} className="relative z-10">
          <motion.div {...fade(0)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-sm backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Open to new opportunities
          </motion.div>

          <h1 className="font-display text-[clamp(3.2rem,9vw,7.5rem)] font-bold leading-[0.92] tracking-tight">
            {renderWord(profile.firstName)}
            {renderWord(profile.lastName, 'text-gradient pb-2')}
          </h1>

          <motion.p {...fade(0.6)} className="mt-6 text-xl text-muted sm:text-2xl">
            Senior <RoleTicker start={ready} />
          </motion.p>

          <motion.p {...fade(0.7)} className="mt-5 max-w-xl leading-relaxed text-muted">
            I build polished, high-performance Unity games — from physics-heavy simulators to addictive puzzlers — played by
            <span className="font-semibold text-fg"> 3M+ players</span> worldwide.
          </motion.p>

          <motion.div {...fade(0.85)} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <button
                onClick={() => scrollToId('projects')}
                className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-[0_10px_40px_-10px_var(--accent)]"
              >
                <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-accent to-accent-2 transition-transform duration-500 group-hover:translate-y-0" />
                <Play size={18} className="relative fill-current" />
                <span className="relative">Press Start</span>
                <span className="relative hidden font-mono text-xs opacity-70 sm:inline">— view games</span>
              </button>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} download className="flex items-center gap-2 rounded-full border border-line bg-surface/60 px-6 py-4 font-semibold backdrop-blur transition-colors hover:border-accent">
                <Download size={18} /> Resume
              </a>
            </Magnetic>
          </motion.div>

          <motion.div {...fade(1)} className="mt-10 flex items-center gap-5 text-sm text-muted">
            <span className="flex items-center gap-1.5">
              <MapPin size={15} /> Lahore, Pakistan
            </span>
            <span className="h-4 w-px bg-line" />
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-lg transition-colors hover:text-fg" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-lg transition-colors hover:text-fg" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <button onClick={() => scrollToId('contact')} className="flex items-center gap-1 transition-colors hover:text-fg">
              Let's talk <ArrowUpRight size={15} />
            </button>
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 -z-0 translate-x-[18%] opacity-15 dark:opacity-30 lg:pointer-events-auto lg:relative lg:inset-auto lg:h-[560px] lg:translate-x-0 lg:opacity-100">
          <motion.div
            style={{ scale: sceneScale }}
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-full w-full"
          >
            <Suspense fallback={null}>{ready && <HeroScene dark={theme === 'dark'} active={inView} />}</Suspense>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollToId('about')}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted sm:flex"
        aria-label="Scroll down"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-line pt-2">
          <motion.span className="h-2 w-1 rounded-full bg-accent" animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} />
        </span>
        Scroll
      </motion.button>
    </section>
  )
}
