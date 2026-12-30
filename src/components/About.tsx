import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { GraduationCap, Info, Terminal, TriangleAlert, ChevronRight } from 'lucide-react'
import { consoleLines, education, hobbies, profile } from '../data'
import SectionTitle from './SectionTitle'

function UnityConsole() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (!inView || line >= consoleLines.length) return
    const current = consoleLines[line]
    if (current.type !== 'cmd') {
      const t = window.setTimeout(() => {
        setLine((l) => l + 1)
        setChars(0)
      }, 280)
      return () => window.clearTimeout(t)
    }
    if (chars < current.text.length) {
      const t = window.setTimeout(() => setChars((c) => c + 1), 45)
      return () => window.clearTimeout(t)
    }
    const t = window.setTimeout(() => {
      setLine((l) => l + 1)
      setChars(0)
    }, 250)
    return () => window.clearTimeout(t)
  }, [inView, line, chars])

  return (
    <div ref={ref} className="card overflow-hidden font-mono text-[13px] shadow-2xl shadow-black/10">
      <div className="flex items-center gap-2 border-b border-line bg-bg-soft px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex items-center gap-1.5 text-xs text-muted">
          <Terminal size={13} /> Console — Saghar.cs
        </span>
        <span className="ml-auto hidden gap-3 text-[11px] text-muted sm:flex">
          <span>Clear</span>
          <span>Collapse</span>
          <span className="text-accent">Error Pause</span>
        </span>
      </div>
      <div className="min-h-[330px] space-y-2.5 p-5">
        {consoleLines.slice(0, line + 1).map((l, i) => {
          const typing = i === line
          const text = l.type === 'cmd' && typing ? l.text.slice(0, chars) : l.text
          if (typing && l.type !== 'cmd') return null
          return (
            <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-2">
              {l.type === 'cmd' && <ChevronRight size={15} className="mt-0.5 shrink-0 text-accent" />}
              {l.type === 'out' && <Info size={14} className="mt-0.5 shrink-0 text-muted" />}
              {l.type === 'warn' && <TriangleAlert size={14} className="mt-0.5 shrink-0 text-amber-500" />}
              <span className={l.type === 'cmd' ? 'text-fg' : l.type === 'warn' ? 'text-amber-500' : 'text-muted'}>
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
    <section id="about" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <SectionTitle index="01" label="About me" title="Turning ideas into games players love." />
      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="space-y-6 text-lg leading-relaxed text-muted"
        >
          <p>{profile.summary}</p>
          <p>
            I've worked across <span className="text-fg">simulation, racing, sports, puzzle and hyper-casual</span> genres — owning
            everything from gameplay systems and physics to UI Toolkit migrations, ad mediation, analytics and full-stack Firebase with
            Gemini AI. I love mentoring teams and taking projects <span className="text-fg">from prototype to launch</span>.
          </p>

          <div className="card spotlight flex gap-4 p-5 text-base">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
              <GraduationCap size={22} />
            </span>
            <div>
              <p className="font-semibold text-fg">
                {education.degree} · {education.year}
              </p>
              <p className="text-sm">{education.school}</p>
              <p className="mt-2 text-sm">{education.project}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {hobbies.map((h) => (
              <span key={h} className="rounded-full border border-line px-4 py-1.5 text-sm">
                {h}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40, rotate: 1.5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}>
          <UnityConsole />
        </motion.div>
      </div>
    </section>
  )
}
