import type { MouseEvent } from 'react'
import { motion } from 'motion/react'
import { Bot, ChartColumn, Code, Coins, Flame, Gamepad2, Gauge } from 'lucide-react'
import { skills } from '../data'
import SectionTitle from './SectionTitle'

const icons = { Code2: Code, Bot, Gamepad2, Flame, Coins, BarChart3: ChartColumn, Gauge }

export const spotlight = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Skills() {
  return (
    <section id="skills" className="relative bg-bg-soft py-20 md:py-28">
      <div className="container-wide">
        <SectionTitle
          label="Skills & Tools"
          title="My technical inventory."
          subtitle="Senior Unity engineering stack — combining SOLID C# architecture, 60 FPS mobile profiling, revenue mediation, Gemini AI backends, and Claude AI agentic workflows."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons]
            return (
              <motion.div
                key={s.title}
                onMouseMove={spotlight}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`card spotlight group p-6 transition-colors hover:border-accent/40 sm:p-7 ${s.wide ? 'lg:col-span-2' : ''}`}
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent/15 to-accent-2/15 text-accent transition-transform duration-500 group-hover:rotate-[360deg] sm:h-12 sm:w-12">
                    <Icon size={22} />
                  </span>
                  <span className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-[11px] font-medium text-muted">
                    {s.badge}
                  </span>
                </div>
                <h3 className="mb-4 font-display text-xl font-semibold">{s.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it, j) => (
                    <motion.span
                      key={it}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.12 + j * 0.03 }}
                      whileHover={{ y: -2 }}
                      className="rounded-lg border border-line bg-bg px-3 py-1.5 text-xs font-medium text-fg/90 transition-colors hover:border-accent hover:text-accent sm:text-sm"
                    >
                      {it}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
