'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { SiGithub, SiLinkedin, SiUpwork } from 'react-icons/si'
import Strings from '@/constants/strings'
import { useGoogleReCaptcha } from '@/hooks/useGoogleReCaptcha'
import SectionHeading from '@/Components/v2/SectionHeading'
import GlassCard from '@/Components/v2/fx/GlassCard'
import Magnetic from '@/Components/v2/fx/Magnetic'
import { Reveal } from '@/Components/v2/fx/Reveal'

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const profiles = [
  { name: 'LinkedIn', handle: Strings.linkedInUsername, url: Strings.linkedInLink, icon: SiLinkedin },
  { name: 'GitHub', handle: Strings.githubUsername, url: Strings.githubLink, icon: SiGithub },
  { name: 'Upwork', handle: Strings.upworkUsername, url: Strings.upworkLink, icon: SiUpwork },
]

const emptyForm = { name: '', email: '', subject: '', message: '' }

const fieldClass =
  'w-full rounded-2xl border border-glass-line bg-glass px-4 py-3.5 text-ink placeholder:text-muted/70 transition-colors focus:border-highlight focus:outline-none'

const Contact = () => {
  const { executeRecaptcha, preloadRecaptcha } = useGoogleReCaptcha()
  const [form, setForm] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (message) setMessage('')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(Strings.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${Strings.email}`
    }
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name) return setMessage('Please enter your name.')
    if (!form.email) return setMessage('Please enter your email.')
    if (!EMAIL_PATTERN.test(form.email)) return setMessage('Please enter a valid email address.')
    if (!form.subject) return setMessage('Please enter a subject.')
    if (!form.message) return setMessage('Please enter your message.')

    setIsSubmitting(true)
    setMessage('')
    try {
      const gRecaptchaToken = await executeRecaptcha('contact_form')
      if (!gRecaptchaToken) throw new Error('Recaptcha verification failed')

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, gRecaptchaToken }),
      })
      if (res.ok) {
        setIsSuccess(true)
        setForm(emptyForm)
      } else {
        const data = await res.json().catch(() => ({}))
        setMessage(data.error || 'Failed to send message. Please try again.')
      }
    } catch {
      setMessage('Something went wrong. Please check your connection.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24">
      <div className="mx-auto max-w-[84rem] px-4 py-8 sm:px-6 lg:px-10">
        <SectionHeading
          index="06"
          kicker="Contact"
          title="Got a project"
          accent="or a role?"
          intro="Tell me what you're building. I usually reply within a day."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.35fr]">
          <Reveal className="flex flex-col gap-4">
            <GlassCard className="p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Email</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <a href={`mailto:${Strings.email}`} className="break-all text-lg font-semibold text-ink hover:text-highlight sm:text-xl">
                  {Strings.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-glass-line px-3.5 py-2 text-sm text-ink transition-colors hover:border-highlight"
                >
                  {copied ? <Check className="h-4 w-4 text-highlight" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </GlassCard>

            {profiles.map(({ name, handle, url, icon: Icon }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="block">
                <GlassCard className="p-5" contentClassName="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-canvas">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{name}</span>
                    <span className="block truncate text-ink">{handle}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-transform group-hover/glass:rotate-45 group-hover/glass:text-highlight" />
                </GlassCard>
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.05}>
            <GlassCard className="p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {isSuccess ? (
                  <motion.div
                    key="sent"
                    role="status"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-highlight text-on-highlight">
                      <Check className="h-8 w-8" />
                    </span>
                    <h3 className="mt-6 font-display text-3xl font-bold uppercase text-ink">Message sent</h3>
                    <p className="mt-2 text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                    <button
                      type="button"
                      onClick={() => setIsSuccess(false)}
                      className="mt-8 rounded-full border border-glass-line px-6 py-3 text-sm text-ink hover:border-highlight"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={onSubmit}
                    onFocus={() => preloadRecaptcha().catch(() => {})}
                    noValidate
                    aria-labelledby="contact-form-title"
                    className="space-y-4"
                  >
                    <h3 id="contact-form-title" className="font-display text-2xl font-bold uppercase text-ink">
                      Send a message
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="sr-only">Name</span>
                        <input name="name" value={form.name} onChange={onChange} placeholder="Your name" autoComplete="name" className={fieldClass} />
                      </label>
                      <label className="block">
                        <span className="sr-only">Email</span>
                        <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" autoComplete="email" className={fieldClass} />
                      </label>
                    </div>
                    <label className="block">
                      <span className="sr-only">Subject</span>
                      <input name="subject" value={form.subject} onChange={onChange} placeholder="What's it about?" className={fieldClass} />
                    </label>
                    <label className="block">
                      <span className="sr-only">Message</span>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={onChange}
                        rows={6}
                        placeholder="A few lines about the project, role or idea"
                        className={`${fieldClass} resize-none`}
                      />
                    </label>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-[11px] leading-tight text-muted">
                        Protected by reCAPTCHA. Google{' '}
                        <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline">Privacy</a> &amp;{' '}
                        <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="underline">Terms</a> apply.
                      </p>
                      <Magnetic strength={0.2}>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-bold text-on-accent shadow-[0_0_40px_-8px_var(--fx-glow)] disabled:opacity-60"
                        >
                          {isSubmitting ? 'Sending…' : 'Send message'}
                          <Send className="h-4 w-4" />
                        </button>
                      </Magnetic>
                    </div>
                    {message && (
                      <p role="alert" className="text-sm font-medium text-ink">
                        {message}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
