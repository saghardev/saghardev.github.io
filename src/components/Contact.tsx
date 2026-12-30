import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, Check, Copy, LoaderCircle, Mail, MapPin, Send } from 'lucide-react'
import { profile } from '../data'
import { scrollToId } from '../lib/scroll'
import SectionTitle from './SectionTitle'
import Magnetic from './Magnetic'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const input = 'w-full rounded-xl border border-line bg-bg px-4 py-3.5 outline-none transition-colors placeholder:text-muted/60 focus:border-accent'

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle index="05" label="Contact" title="Ready for the next level?" subtitle="Have a game to build, a team to level up or a role to fill? My inbox is always open." />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="space-y-4">
            <div className="card flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
                <Mail size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted">Email</p>
                <a href={`mailto:${profile.email}`} className="block truncate font-medium hover:text-accent">
                  {profile.email}
                </a>
              </div>
              <button onClick={copy} aria-label="Copy email" className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-accent">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={String(copied)} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            <div className="card flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-2/10 text-accent-2">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-xs text-muted">Based in</p>
                <p className="font-medium">{profile.location}</p>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              {[
                { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
                { href: profile.github, label: 'GitHub', Icon: GithubIcon },
              ].map(({ href, label, Icon }) => (
                <Magnetic key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
                    <Icon className="text-base" /> {label}
                  </a>
                </Magnetic>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="card space-y-4 p-6 sm:p-8"
          >
            <input type="hidden" name="_subject" value="New message from your portfolio!" />
            <input type="hidden" name="_template" value="table" />
            <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="grid gap-4 sm:grid-cols-2">
              <input required name="name" placeholder="Your name" className={input} />
              <input required type="email" name="email" placeholder="Your email" className={input} />
            </div>
            <input name="company" placeholder="Company / Studio (optional)" className={input} />
            <textarea required name="message" rows={5} placeholder="Tell me about your project or role…" className={`${input} resize-none`} />
            <button
              disabled={status === 'sending'}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-accent py-4 font-semibold text-white disabled:opacity-70"
            >
              <span className="absolute inset-0 translate-x-[-101%] bg-gradient-to-r from-accent to-accent-2 transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative flex items-center gap-2">
                {status === 'sending' ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1" />}
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </span>
            </button>
            <AnimatePresence>
              {status === 'sent' && (
                <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-sm text-emerald-500">
                  ✓ Message sent — I'll get back to you soon!
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-sm text-red-500">
                  Something went wrong. Please email me directly.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Three.js & a game-dev mindset.
        </p>
        <button onClick={() => scrollToId('home')} className="group flex items-center gap-2 transition-colors hover:text-fg">
          Back to top
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-transform group-hover:-translate-y-1">
            <ArrowUp size={15} />
          </span>
        </button>
      </div>
    </footer>
  )
}
