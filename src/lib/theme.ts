import { useSyncExternalStore } from 'react'
import { prefersReducedMotion } from './scroll'

export type Theme = 'dark' | 'light'

const listeners = new Set<() => void>()
const getTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

function applyTheme(t: Theme) {
  document.documentElement.classList.toggle('dark', t === 'dark')
  try {
    localStorage.setItem('saghar-theme', t)
  } catch {
    /* ignore */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#07080c' : '#f6f7fb')
  listeners.forEach((l) => l())
}

export function useTheme() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    getTheme,
  )
}

/** Toggle theme with a circular "reveal" from the click position (View Transitions API). */
export function toggleTheme(x = window.innerWidth / 2, y = 0) {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark'
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
  if (!doc.startViewTransition || prefersReducedMotion()) {
    applyTheme(next)
    return
  }
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const t = doc.startViewTransition(() => applyTheme(next))
  t.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.7,0,.3,1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
}
