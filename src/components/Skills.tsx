import type { MouseEvent } from 'react'
import { motion } from 'motion/react'
import { ChartColumn, Code, Coins, Flame, Gamepad2, Gauge } from 'lucide-react'
import { skills } from '../data'
import SectionTitle from './SectionTitle'

const icons = { Code2: Code, Gamepad2, Flame, Coins, BarChart3: ChartColumn, Gauge }

export const spotlight = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Skills() {
  return (
    <section id="skills" className="relative bg-bg-soft py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle index="02" label="Skills & tools" title="My technical inventory." subtitle="The engine, tools and services I use to ship fast, stable and profitable games." />
        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons]
            return (
              <motion.div
                key={s.title}
                onMouseMove={spotlight}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`card spotlight group p-7 transition-colors hover:border-accent/40 ${s.wide ? 'md:col-span-2' : ''}`}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent/15 to-accent-2/15 text-accent transition-transform duration-500 group-hover:rotate-[360deg]">
                    <Icon size={22} />
                  </span>
                  <span className="font-mono text-xs text-muted">{String(s.items.length).padStart(2, '0')} items</span>
                </div>
                <h3 className="mb-4 font-display text-xl font-semibold">{s.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it, j) => (
                    <motion.span
                      key={it}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + j * 0.04 }}
                      whileHover={{ y: -3 }}
                      className="rounded-lg border border-line bg-bg px-3 py-1.5 text-sm text-fg/90 transition-colors hover:border-accent hover:text-accent"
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
