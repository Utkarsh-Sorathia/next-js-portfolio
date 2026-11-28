'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import Strings from '@/constants/strings'
import socialLinks from '@/data/importantLinks'
import { useGoogleReCaptcha } from '@/hooks/useGoogleReCaptcha'
import Marquee from '@/Components/v2/fx/Marquee'

const siteLinks = [
  { name: 'Home', href: '/' },
  { name: 'Work', href: '/#projects' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Services', href: '/#services' },
  { name: 'Contact', href: '/#contact' },
  { name: 'Writing', href: '/blogs' },
]

const SiteFooter = () => {
  const { executeRecaptcha, preloadRecaptcha } = useGoogleReCaptcha()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      setMessage('Please enter an email.')
      return
    }
    if (!executeRecaptcha) {
      setMessage('ReCAPTCHA not ready. Please try again.')
      return
    }

    setMessage('')
    setIsSubmitting(true)
    try {
      const gRecaptchaToken = await executeRecaptcha('subscribe_newsletter')
      if (!gRecaptchaToken) throw new Error('Recaptcha failed')

      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, gRecaptchaToken }),
      })
      const data = await res.json()
      setMessage(data.message || data.error)
      if (res.ok) setEmail('')
    } catch {
      setMessage('Failed to subscribe. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className="relative overflow-hidden pt-10">
      <Link href="/#contact" aria-label="Go to the contact form" className="group block font-display text-[18vw] font-extrabold uppercase leading-none sm:text-[12vw]">
        <Marquee
          items={["Let's talk", 'Start a project']}
          duration={26}
          separator="→"
          className="text-outline transition-colors duration-500 group-hover:text-highlight footer-cta md:[--marquee-duration:44s]! [&_*]:[-webkit-text-stroke-color:var(--color-highlight)]"
        />
      </Link>

      {/* Full-width band rather than a floating card */}
      <div className="mt-10 border-t border-line bg-raised/70">
      <div className="mx-auto max-w-[84rem] px-4 pb-24 pt-14 sm:px-6 sm:pb-10 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="min-w-0 md:col-span-6 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 text-ink">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-highlight font-display text-sm font-extrabold text-on-highlight">
                US
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-[0.12em]">Utkarsh Sorathia</span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              Full stack developer building web and mobile products with Next.js, the MERN stack and React Native.
            </p>
            <a
              href={`mailto:${Strings.email}`}
              className="mt-4 inline-flex items-center gap-2 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:text-highlight hover:decoration-highlight"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {Strings.email}
            </a>
          </div>

          {/* Link columns */}
          <div className="grid min-w-0 grid-cols-2 gap-8 md:col-span-6 lg:col-span-4">
            <nav aria-label="Footer">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Site</p>
              <ul className="mt-5 space-y-3">
                {siteLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-ink transition-colors hover:text-highlight">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Elsewhere</p>
              <ul className="mt-5 space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 text-ink transition-colors hover:text-highlight"
                    >
                      <span className="text-[15px] text-muted transition-colors group-hover:text-highlight [&_svg]:text-current!" aria-hidden="true">{link.icon}</span>
                      {link.name}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:rotate-45 group-hover:opacity-100" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="min-w-0 md:col-span-12 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Newsletter</p>
            <p className="mt-2 text-sm text-ink">New posts on building for the web and mobile. No spam.</p>
            <form
              onSubmit={handleSubscribe}
              onFocus={() => preloadRecaptcha().catch(() => {})}
              className="mt-4 flex max-w-md items-center gap-2 rounded-full border border-line bg-canvas p-1.5 focus-within:border-highlight"
            >
              <input
                type="email"
                aria-label="Email address for newsletter"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-ink placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-canvas transition-colors hover:bg-accent hover:text-on-accent disabled:opacity-50"
              >
                {isSubmitting ? '…' : 'Subscribe'}
              </button>
            </form>
            {message && (
              <p role="status" className="mt-3 text-sm text-ink">
                {message}
              </p>
            )}
            <p className="mt-3 text-[10px] leading-tight text-muted">
              Protected by reCAPTCHA. Google{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline">Privacy</a> &amp;{' '}
              <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="underline">Terms</a> apply.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span>© {new Date().getFullYear()} Utkarsh Sorathia · Surat, India</span>
          <span className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <a href="#main-content" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
              Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </span>
        </div>
      </div>
      </div>
    </footer>
  )
}

export default SiteFooter
