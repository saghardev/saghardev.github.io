import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Briefcase, CheckCircle2, MapPin, Sparkles } from 'lucide-react'
import { experience } from '../data'
import SectionTitle from './SectionTitle'
import { spotlight } from './Skills'

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="experience" className="relative bg-bg-soft py-20 md:py-28">
      <div className="container-wide">
        <SectionTitle
          label="Career History"
          title="6+ years shipping 50+ studio titles."
          subtitle="Five Lahore studios — progressing from simulation & racing game developer to Senior Unity Engineer and AI integrator across 100M+ download titles."
        />

        <div ref={ref} className="relative">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-line md:left-1/2" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-[15px] top-0 w-px origin-top bg-gradient-to-b from-accent to-accent-2 md:left-1/2" />

          <div className="space-y-10 sm:space-y-12">
            {experience.map((e, i) => {
              const left = i % 2 === 0
              return (
                <div key={e.company} className={`relative flex md:items-start ${left ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className={`absolute left-0 top-6 z-10 grid h-[31px] w-[31px] place-items-center rounded-full border-2 bg-bg md:left-1/2 md:-translate-x-1/2 ${e.current ? 'border-accent' : 'border-line'}`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ${e.current ? 'animate-pulse bg-accent' : 'bg-muted'}`} />
                  </motion.span>

                  <div className="hidden md:block md:w-1/2" />
                  <motion.div
                    initial={{ opacity: 0, x: left ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-11 w-full md:ml-0 md:w-1/2 ${left ? 'md:pr-12 lg:pr-16' : 'md:pl-12 lg:pl-16'}`}
                  >
                    <div onMouseMove={spotlight} className="card spotlight p-5 transition-colors hover:border-accent/40 sm:p-7">
                      <div className="mb-3 flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">{e.period}</span>
                        {e.current && <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">● Current</span>}
                      </div>
                      <h3 className="font-display text-lg font-semibold sm:text-xl">{e.role}</h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                        <span className="flex items-center gap-1.5 font-medium text-fg">
                          <Briefcase size={14} /> {e.company}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={14} /> {e.place}
                        </span>
                      </p>
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                        {e.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                      {e.highlight && (
                        <div className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-4">
                          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                            <p className="flex items-center gap-2 font-semibold text-fg">
                              <Sparkles size={15} className="text-accent-2" /> {e.highlight.title}
                            </p>
                            {e.highlight.badge && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 size={12} /> {e.highlight.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-sm leading-relaxed text-muted">{e.highlight.text}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
