import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, Download, Star, User } from 'lucide-react'
import { projects, type Category, type Project } from '../data'
import SectionTitle from './SectionTitle'
import ProjectModal from './ProjectModal'

const filters: ('All' | Category)[] = ['All', 'Racing', 'Sports', 'Simulation', 'Puzzle']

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
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 })

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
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
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
        <div className="absolute left-3.5 top-3.5 z-20 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-black/65 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur">
            {p.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-accent/95 px-2.5 py-1 font-mono text-[11px] font-medium text-white shadow-sm backdrop-blur">
            <User size={11} /> Solo Dev
          </span>
        </div>
        <span className="absolute right-3.5 top-3.5 z-20 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="flex gap-3.5 p-4 sm:gap-4 sm:p-5">
        <img src={icon(p)} alt="" className="h-13 w-13 shrink-0 rounded-2xl shadow-md sm:h-14 sm:w-14" loading="lazy" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-lg font-semibold">{p.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted">{p.tagline}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-muted sm:gap-4">
            <span className="flex items-center gap-1 font-semibold text-fg">
              <Download size={13} className="text-accent" /> {p.downloads}
            </span>
            <span className="flex items-center gap-1">
              <Star size={13} className="fill-amber-400 text-amber-400" /> {p.rating}
            </span>
            <span className="text-accent">Inspect →</span>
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
    <section id="projects" className="container-wide relative py-20 md:py-28">
      <SectionTitle
        label="Solo-Built Games"
        title="Commercial games I built solo, end-to-end."
        subtitle="Every title below was architected and developed solo for studio release on Google Play — tap any card to inspect screenshots, systems I engineered, and the tech stack."
      />

      <div className="mb-9 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${filter === f ? 'border-transparent text-white' : 'border-line text-muted hover:text-fg'}`}
          >
            {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative">
              {f}
              <span className="ml-1.5 font-mono text-xs opacity-65">{f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}</span>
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
