import Lenis from 'lenis'

export let lenis: Lenis | null = null

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initLenis() {
  if (lenis || prefersReducedMotion()) return
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
  const raf = (t: number) => {
    lenis?.raf(t)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: id === 'home' ? 0 : -72, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
