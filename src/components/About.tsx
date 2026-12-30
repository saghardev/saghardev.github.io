import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { Bot, ChevronRight, Gauge, GraduationCap, Info, Rocket, Terminal, TrendingUp, TriangleAlert } from 'lucide-react'
import { consoleLines, education, hobbies, profile, recruiterPillars } from '../data'
import SectionTitle from './SectionTitle'
import { spotlight } from './Skills'

const pillarIcons = { Rocket, Gauge, TrendingUp, Bot }

function UnityConsole() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (!inView || line >= consoleLines.length) return
    const current = consoleLines[line]
    if (current.type !== 'cmd') {
      const t = window.setTimeout(() => {
        setLine((l) => l + 1)
        setChars(0)
      }, 260)
      return () => window.clearTimeout(t)
    }
    if (chars < current.text.length) {
      const t = window.setTimeout(() => setChars((c) => c + 1), 40)
      return () => window.clearTimeout(t)
    }
    const t = window.setTimeout(() => {
      setLine((l) => l + 1)
      setChars(0)
    }, 220)
    return () => window.clearTimeout(t)
  }, [inView, line, chars])

  return (
    <div ref={ref} className="card overflow-hidden font-mono text-xs shadow-2xl shadow-black/5 sm:text-[13px]">
      <div className="flex items-center gap-2 border-b border-line bg-bg-soft px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex items-center gap-1.5 truncate text-xs text-muted sm:ml-3">
          <Terminal size={13} className="shrink-0" /> Console — Saghar.cs
        </span>
        <span className="ml-auto hidden gap-3 text-[11px] text-muted sm:flex">
          <span>Clear</span>
          <span>Collapse</span>
          <span className="text-accent">Error Pause</span>
        </span>
      </div>
      <div className="min-h-[290px] space-y-2.5 p-4 sm:min-h-[330px] sm:p-5">
        {consoleLines.slice(0, line + 1).map((l, i) => {
          const typing = i === line
          const text = l.type === 'cmd' && typing ? l.text.slice(0, chars) : l.text
          if (typing && l.type !== 'cmd') return null
          return (
            <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-2">
              {l.type === 'cmd' && <ChevronRight size={15} className="mt-0.5 shrink-0 text-accent" />}
              {l.type === 'out' && <Info size={14} className="mt-0.5 shrink-0 text-muted" />}
              {l.type === 'warn' && <TriangleAlert size={14} className="mt-0.5 shrink-0 text-amber-500" />}
              <span className={`break-words ${l.type === 'cmd' ? 'text-fg' : l.type === 'warn' ? 'text-amber-500' : 'text-muted'}`}>
                {text}
                {typing && <span className="blink ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" />}
              </span>
            </motion.div>
          )
        })}
        {line >= consoleLines.length && (
          <div className="flex items-center gap-2">
            <ChevronRight size={15} className="text-accent" />
            <span className="blink inline-block h-4 w-2 bg-accent" />
          </div>
        )}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="container-wide relative py-20 md:py-28">
      <SectionTitle
        label="About & Hiring Value"
        title="Full-lifecycle builder. Senior team multiplier."
        subtitle="6+ years taking 50+ mobile games from initial Unity architecture to 3M+ downloads — elevating code quality, runtime performance, and studio revenue."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="min-w-0 space-y-5 text-base leading-relaxed text-muted sm:text-lg"
        >
          <p>{profile.summary}</p>
          <p>
            Across <span className="font-medium text-fg">50+ commercial titles</span> spanning simulation, racing, sports, puzzle, and hyper-casual
            genres, I have owned <span className="font-medium text-fg">end-to-end Unity client engineering</span> from concept to Google Play
            launch — delivering gameplay mechanics, physics, UI Toolkit / uGUI flows, 60 FPS low-end device profiling, ad mediation, and analytics,
            while mentoring junior developers and integrating <span className="font-medium text-fg">Gemini AI backends &amp; Claude AI agentic workflows</span>.
          </p>

          <div className="card spotlight flex gap-4 p-4 text-base sm:p-5" onMouseMove={spotlight}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent sm:h-12 sm:w-12">
              <GraduationCap size={22} />
            </span>
            <div>
              <p className="font-semibold text-fg">
                {education.degree} · {education.year}
              </p>
              <p className="text-sm">{education.school}</p>
              <p className="mt-1.5 text-sm">{education.project}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {hobbies.map((h) => (
              <span key={h} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm">
                {h}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          <UnityConsole />
        </motion.div>
      </div>

      {/* Recruiter Value-Addition Grid */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {recruiterPillars.map((p, i) => {
          const Icon = pillarIcons[p.icon as keyof typeof pillarIcons]
          return (
            <motion.div
              key={p.title}
              onMouseMove={spotlight}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="card spotlight p-5 transition-colors hover:border-accent/40 sm:p-6"
            >
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/15 to-accent-2/15 text-accent">
                <Icon size={20} />
              </span>
              <h3 className="font-display text-lg font-semibold text-fg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
