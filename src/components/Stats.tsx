import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'motion/react'
import { marquee, stats } from '../data'

export function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="relative overflow-hidden border-y border-line bg-bg-soft py-4 sm:py-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee flex w-max gap-8 sm:gap-10">
        {row.map((m, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-base font-semibold text-muted sm:gap-10 sm:text-xl">
            {m}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref} className="tabular-nums">
      {v}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="container-wide relative py-14 sm:py-20">
      <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="card group relative overflow-hidden p-4 sm:p-6"
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition-all group-hover:bg-accent/25" />
            <p className="mb-3 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-2 sm:mb-4">
              🏆 {s.tag}
            </p>
            <p className="font-display text-3xl font-bold sm:text-5xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-muted sm:text-sm">
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
