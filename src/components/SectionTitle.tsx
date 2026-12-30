import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

export default function SectionTitle({ index, label, title, subtitle }: { index: string; label: string; title: string; subtitle?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const words = title.split(' ')
  return (
    <div ref={ref} className="mb-14 max-w-3xl">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.6 }}
        className="mb-4 flex items-center gap-3 font-mono text-sm text-accent"
      >
        <span className="text-muted">// {index}</span>
        <span className="h-px w-10 bg-accent/50" />
        {label}
      </motion.p>
      <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1.5 align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '110%' }}
              animate={inView ? { y: 0 } : { y: '110%' }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}&nbsp;
            </motion.span>
          </span>
        ))}
      </h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 text-lg text-muted"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
