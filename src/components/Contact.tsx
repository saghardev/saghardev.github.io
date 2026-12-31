import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, ArrowUpRight, Briefcase, Check, Copy, Download, Globe, LoaderCircle, Mail, MapPin, Send } from 'lucide-react'
import { profile } from '../data'
import { scrollToId } from '../lib/scroll'
import SectionTitle from './SectionTitle'
import Magnetic from './Magnetic'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

type Status = 'idle' | 'sending' | 'sent' | 'compose'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)
  const [gmailUrl, setGmailUrl] = useState('')
  const [mailtoUrl, setMailtoUrl] = useState('')

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const openDirectCompose = (data: FormData) => {
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const company = String(data.get('company') || '').trim()
    const message = String(data.get('message') || '').trim()

    const subject = `Portfolio Inquiry from ${name}${company ? ` (${company})` : ''}`
    const body = `${message}\n\n---\nName: ${name}\nEmail: ${email}${company ? `\nCompany / Role: ${company}` : ''}`

    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setMailtoUrl(mailto)
    setGmailUrl(gmail)
    setStatus('compose')
    window.location.href = mailto
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    if (formData.get('_honey')) return

    // 1. Silent in-page submission when Web3Forms or Formspree is configured
    if (profile.web3formsKey) {
      setStatus('sending')
      try {
        const name = String(formData.get('name') || '').trim()
        const email = String(formData.get('email') || '').trim()
        const company = String(formData.get('company') || '').trim()
        const message = String(formData.get('message') || '').trim()

        const payload = new FormData()
        payload.append('access_key', profile.web3formsKey)
        payload.append('subject', `New Portfolio Message from ${name}${company ? ` (${company})` : ''}`)
        payload.append('from_name', name)
        payload.append('name', name)
        payload.append('email', email)
        if (company) payload.append('company', company)
        payload.append('message', message)

        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: payload,
        })
        const json = (await res.json()) as { success?: boolean }
        if (!res.ok || !json.success) throw new Error()
        setStatus('sent')
        form.reset()
        return
      } catch {
        openDirectCompose(formData)
        return
      }
    }

    if (profile.formspreeId) {
      setStatus('sending')
      try {
        const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        })
        if (!res.ok) throw new Error()
        setStatus('sent')
        form.reset()
        return
      } catch {
        openDirectCompose(formData)
        return
      }
    }

    // 2. Reliable zero-backend direct compose (Mail app + 1-click Gmail Web option)
    openDirectCompose(formData)
  }

  const input = 'w-full rounded-xl border border-line bg-bg px-4 py-3.5 text-sm sm:text-base outline-none transition-colors placeholder:text-muted/60 focus:border-accent'

  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="container-wide relative">
        <SectionTitle
          label="Hire & Contact"
          title="Ready to build your next hit game?"
          subtitle="Looking for a Senior Unity Developer with 6+ years and 50+ commercial games delivered from architecture to global launch? Let's talk."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="min-w-0 space-y-4">
            <div className="card p-5">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                <Briefcase size={14} /> Recruiter Quick Snapshot
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-medium">
                {['Full-Time Senior Role', 'Remote Worldwide', 'Relocation / Hybrid', 'Contract & Studio Consulting'].map((tag) => (
                  <span key={tag} className="rounded-lg border border-line bg-bg px-3 py-1.5 text-fg/90">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                <Globe size={13} className="shrink-0 text-accent" /> Fast response for interviews, technical assessments &amp; studio discussions.
              </p>
            </div>

            <div className="card flex items-center gap-3.5 p-4 sm:gap-4 sm:p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent sm:h-12 sm:w-12">
                <Mail size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-xs text-muted">
                  <span>Direct Email</span>
                  {copied && <span role="status" className="font-semibold text-emerald-600 dark:text-emerald-400">✓ Copied!</span>}
                </p>
                <a href={`mailto:${profile.email}`} className="block break-all text-[13px] font-medium hover:text-accent sm:text-base">
                  {profile.email}
                </a>
              </div>
              <button onClick={copy} aria-label={copied ? 'Email copied to clipboard' : 'Copy email'} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-accent">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={String(copied)} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <div className="card flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-2/10 text-accent-2">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-xs text-muted">Based in</p>
                <p className="font-medium">{profile.location}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              {[
                { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
                { href: profile.github, label: 'GitHub', Icon: GithubIcon },
              ].map(({ href, label, Icon }) => (
                <Magnetic key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
                    <Icon className="text-base" /> {label}
                  </a>
                </Magnetic>
              ))}
              <Magnetic>
                <a href={profile.resume} download className="flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-semibold text-bg transition-transform hover:scale-[1.02]">
                  <Download size={16} /> Download Resume
                </a>
              </Magnetic>
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="card min-w-0 space-y-4 p-5 sm:p-8"
          >
            <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="grid gap-4 sm:grid-cols-2">
              <input required name="name" placeholder="Your name" className={input} />
              <input required type="email" name="email" placeholder="Your work email" className={input} />
            </div>
            <input name="company" placeholder="Company / Studio & Role (optional)" className={input} />
            <textarea required name="message" rows={5} placeholder="Tell me about your role, studio, or game project…" className={`${input} resize-none`} />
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
                <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  ✓ Message sent — I'll get back to you soon!
                </motion.p>
              )}
              {status === 'compose' && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-center text-xs sm:text-sm"
                >
                  <p className="font-medium text-emerald-700 dark:text-emerald-300">
                    ✓ Message prepared in your mail app — hit Send to deliver!
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      Send via Gmail Web <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent"
                    >
                      Re-open Mail App
                    </a>
                  </div>
                </motion.div>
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
      <div className="container-wide flex flex-col items-center justify-between gap-4 py-8 text-center text-sm text-muted sm:flex-row sm:text-left">
        <p>
          © {new Date().getFullYear()} {profile.name} · Senior Unity Game Developer. Built with React, Three.js &amp; a game-dev mindset.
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
