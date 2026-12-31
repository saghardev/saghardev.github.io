import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, ChevronDown, ChevronUp, Download, Layers, Star } from 'lucide-react'
import { projects, type Category, type Project } from '../data'
import SectionTitle from './SectionTitle'
import ProjectModal from './ProjectModal'

const filters: ('All' | Category)[] = ['All', 'Action & FPS', 'Simulation & Idle', 'Racing & Sports', 'Puzzle & Board']
const INITIAL_COUNT = 9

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
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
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
        <span className="absolute left-3.5 top-3.5 z-20 rounded-full bg-black/65 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur">
          {p.category}
        </span>
        <span className="absolute right-3.5 top-3.5 z-20 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="flex gap-3.5 p-4 sm:gap-4 sm:p-5">
        <img src={icon(p)} alt="" className="h-13 w-13 shrink-0 rounded-2xl shadow-md sm:h-14 sm:w-14" loading="lazy" />
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 font-display text-lg font-semibold leading-snug">{p.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted">{p.tagline}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-muted sm:gap-4">
            <span className="flex items-center gap-1 font-semibold text-fg">
              <Download size={13} className="text-accent" /> {p.downloads}
            </span>
            {p.rating ? (
              <span className="flex items-center gap-1">
                <Star size={13} className="fill-amber-400 text-amber-400" /> {p.rating}
              </span>
            ) : (
              <span>Google Play</span>
            )}
            <span className="text-accent">Inspect →</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [showAll, setShowAll] = useState(false)
  const [open, setOpen] = useState<Project | null>(null)

  const filtered = projects.filter((p) => filter === 'All' || p.category === filter)
  const visible = filter === 'All' && !showAll ? filtered.slice(0, INITIAL_COUNT) : filtered

  return (
    <section id="projects" className="container-wide relative py-20 md:py-28">
      <SectionTitle
        label="Selected Portfolio"
        title="14 live highlights from 50+ games."
        subtitle="A curated showcase from 50+ commercial Unity titles reaching 100M+ downloads across FPS, simulation, racing, sports, idle, board, and puzzle genres — tap any card to inspect screenshots and systems."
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

      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <TiltCard key={p.slug} p={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filter === 'All' && filtered.length > INITIAL_COUNT && (
        <div className="mt-9 flex justify-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
          >
            {showAll ? (
              <>
                Show Top {INITIAL_COUNT} Highlights <ChevronUp size={16} />
              </>
            ) : (
              <>
                Show All {filtered.length} Featured Games (+{filtered.length - INITIAL_COUNT} more) <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}

      <div className="card mt-10 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-7">
        <div className="flex items-start gap-3.5 sm:items-center">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
            <Layers size={20} />
          </span>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Showing <span className="font-semibold text-fg">14 live Google Play highlights (100M+ combined downloads)</span> out of{' '}
            <span className="font-semibold text-fg">50+ commercial Unity games &amp; interactive projects</span> delivered across 6+ years of studio production.
          </p>
        </div>
      </div>

      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
