import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const steps = ['Initializing engine…', 'Loading assets…', 'Compiling shaders…', 'Baking lightmaps…', 'Spawning player…', 'Ready.']

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let p = 0
    const id = window.setInterval(() => {
      p = Math.min(100, p + Math.random() * 9 + 3)
      setProgress(p)
      if (p >= 100) {
        window.clearInterval(id)
        window.setTimeout(() => setVisible(false), 350)
      }
    }, 70)
    return () => window.clearInterval(id)
  }, [])

  const step = steps[Math.min(steps.length - 1, Math.floor((progress / 100) * (steps.length - 1)))]

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
            className="relative mb-10"
          >
            <svg viewBox="0 0 64 64" className="h-20 w-20">
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--accent)" />
                  <stop offset="1" stopColor="var(--accent-2)" />
                </linearGradient>
              </defs>
              <motion.path
                d="M32 6 54 19v26L32 58 10 45V19Z"
                fill="none"
                stroke="url(#lg)"
                strokeWidth="3"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
              <text x="32" y="38" textAnchor="middle" fontFamily="Space Grotesk" fontWeight="700" fontSize="16" fill="var(--text)">
                SS
              </text>
            </svg>
          </motion.div>

          <div className="relative w-[min(320px,80vw)]">
            <div className="mb-3 flex justify-between font-mono text-xs text-muted">
              <span>{step}</span>
              <span className="tabular-nums text-fg">{Math.floor(progress)}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <motion.div
                className="h-full rounded-full"
                style={{ width: `${progress}%`, background: 'linear-gradient(90deg,var(--accent),var(--accent-2))' }}
              />
            </div>
            <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
              Saghar Siddique · Portfolio Build v2026
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
