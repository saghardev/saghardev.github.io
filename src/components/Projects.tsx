import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, Download, Star } from 'lucide-react'
import { projects, type Category, type Project } from '../data'
import SectionTitle from './SectionTitle'
import ProjectModal from './ProjectModal'

const filters: ('All' | Category)[] = ['All', 'Puzzle', 'Racing', 'Sports', 'Simulation']

export const shot = (p: Project, n: number) => `/games/${p.slug}/shot${n}.jpg`
export const icon = (p: Project) => `/games/${p.slug}/icon.webp`

function Cover({ p }: { p: Project }) {
  if (!p.portrait) {
    return <motion.img layoutId={`cover-${p.slug}`} src={shot(p, 1)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
  }
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-3 overflow-hidden">
      <img src={shot(p, 1)} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl" />
      {[1, 2, 3].map((n, i) => (
        <img
          key={n}
          src={shot(p, n)}
          alt={`${p.title} screenshot ${n}`}
          loading="lazy"
          className={`relative h-[88%] rounded-xl border-2 border-white/20 shadow-xl transition-transform duration-500 ${
            i === 1 ? 'z-10 group-hover:-translate-y-2 group-hover:scale-105' : i === 0 ? 'translate-y-3 -rotate-3 group-hover:-rotate-6' : 'translate-y-3 rotate-3 group-hover:rotate-6'
          }`}
        />
      ))}
    </div>
  )
}

function TiltCard({ p, onOpen, index }: { p: Project; onOpen: () => void; index: number }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 })

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
      onMouseLeave={() => {
        mx.set(0.5)
        my.set(0.5)
      }}
      onClick={onOpen}
      data-cursor
      className="card group cursor-pointer overflow-hidden transition-[border-color,box-shadow] hover:border-accent/40 hover:shadow-[0_30px_60px_-30px_var(--glow)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-bg-soft">
        <Cover p={p} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur">
          {p.category}
        </span>
        <span className="absolute right-4 top-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="flex gap-4 p-5">
        <img src={icon(p)} alt="" className="h-14 w-14 shrink-0 rounded-2xl shadow-md" loading="lazy" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-lg font-semibold">{p.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted">{p.tagline}</p>
          <div className="mt-3 flex items-center gap-4 font-mono text-xs text-muted">
            <span className="flex items-center gap-1">
              <Star size={13} className="fill-amber-400 text-amber-400" /> {p.rating}
            </span>
            <span className="flex items-center gap-1">
              <Download size={13} /> {p.downloads}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [open, setOpen] = useState<Project | null>(null)
  const list = projects.filter((p) => filter === 'All' || p.category === filter)

  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <SectionTitle index="03" label="Featured games" title="Games I've helped ship." subtitle="Live titles on Google Play — tap any card to see screenshots, my role and the tech behind it." />

      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full border px-5 py-2 text-sm font-medium transition-colors ${filter === f ? 'border-transparent text-white' : 'border-line text-muted hover:text-fg'}`}
          >
            {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative">
              {f}
              <span className="ml-1.5 font-mono text-xs opacity-60">{f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}</span>
            </span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <TiltCard key={p.slug} p={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
