import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, ChevronLeft, ChevronRight, Download, Star, User, X } from 'lucide-react'
import type { Project } from '../data'
import { lenis } from '../lib/scroll'
import { icon, shot } from './Projects'
import { PlayStoreIcon } from './BrandIcons'

export default function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const [[i, dir], setI] = useState<[number, number]>([0, 0])
  const n = p.shots
  const go = useCallback((d: number) => setI(([v]) => [(v + d + n) % n, d]), [n])

  useEffect(() => {
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
    }
  }, [onClose, go])

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
      <motion.div
        role="dialog"
        aria-modal
        aria-label={p.title}
        initial={{ y: 80, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl border border-line bg-surface sm:rounded-3xl"
        data-lenis-prevent
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition-transform hover:rotate-90">
          <X size={18} />
        </button>

        {/* Gallery */}
        <div className={`relative overflow-hidden bg-black ${p.portrait ? 'h-[48vh] sm:h-[460px]' : 'aspect-video'}`}>
          {p.portrait && <img src={shot(p, i + 1)} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-2xl" />}
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.img
              key={i}
              src={shot(p, i + 1)}
              alt={`${p.title} screenshot ${i + 1}`}
              custom={dir}
              initial={{ x: dir >= 0 ? '100%' : '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir >= 0 ? '-100%' : '100%', opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1)
                else if (info.offset.x > 60) go(-1)
              }}
              className={`absolute inset-0 m-auto h-full ${p.portrait ? 'w-auto object-contain py-4' : 'w-full object-cover'}`}
            />
          </AnimatePresence>
          <button onClick={() => go(-1)} aria-label="Previous" className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/75 sm:h-11 sm:w-11">
            <ChevronLeft />
          </button>
          <button onClick={() => go(1)} aria-label="Next" className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/75 sm:h-11 sm:w-11">
            <ChevronRight />
          </button>
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {Array.from({ length: n }).map((_, k) => (
              <button key={k} aria-label={`Screenshot ${k + 1}`} onClick={() => setI([k, k > i ? 1 : -1])} className={`h-2 rounded-full transition-all ${k === i ? 'w-7 bg-white' : 'w-2 bg-white/50'}`} />
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="grid gap-8 p-5 sm:p-9 md:grid-cols-[1.45fr_1fr]">
          <div>
            <div className="mb-5 flex items-start gap-4">
              <img src={icon(p)} alt="" className="h-14 w-14 shrink-0 rounded-2xl shadow-lg sm:h-16 sm:w-16" />
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">{p.category}</span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                    <User size={12} /> {p.ownership}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold sm:text-3xl">{p.title}</h3>
              </div>
            </div>
            <p className="leading-relaxed text-muted">{p.description}</p>
            <h4 className="mb-3 mt-7 font-display font-semibold">End-to-End Solo Engineering Scope</h4>
            <ul className="space-y-2">
              {p.role.map((r, k) => (
                <motion.li key={r} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.05 }} className="flex items-start gap-2.5 text-sm text-muted sm:text-base">
                  <Check size={17} className="mt-0.5 shrink-0 text-accent" /> {r}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line bg-bg p-4">
                <p className="flex items-center gap-1.5 font-display text-2xl font-bold">
                  {p.downloads} <Download size={16} className="text-accent" />
                </p>
                <p className="text-xs text-muted">Google Play Downloads</p>
              </div>
              <div className="rounded-2xl border border-line bg-bg p-4">
                <p className="flex items-center gap-1.5 font-display text-2xl font-bold">
                  {p.rating} <Star size={18} className="fill-amber-400 text-amber-400" />
                </p>
                <p className="text-xs text-muted">Player Rating</p>
              </div>
            </div>
            <div className="rounded-2xl border border-accent/25 bg-accent/5 p-4 text-xs leading-relaxed text-muted">
              <span className="font-semibold text-fg">Studio Production Ownership:</span> Developed solo from initial Unity architecture to live Google Play release, optimization, and monetization.
            </div>
            <div>
              <h4 className="mb-3 font-display font-semibold">Tech stack</h4>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-lg border border-line bg-bg px-3 py-1.5 font-mono text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <a href={p.url} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2.5 rounded-2xl bg-fg py-4 font-semibold text-bg transition-transform hover:scale-[1.02]">
              <PlayStoreIcon /> View Live on Google Play
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
