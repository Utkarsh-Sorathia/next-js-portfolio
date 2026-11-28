'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { animate, useInView } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'
import GlassCard from '@/Components/v2/fx/GlassCard'
import Magnetic from '@/Components/v2/fx/Magnetic'
import Marquee from '@/Components/v2/fx/Marquee'
import { WordsUp } from '@/Components/v2/fx/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

const stack = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'React Native', 'Expo', 'Socket.io', 'Tailwind CSS']
const doing = ['Web apps', 'Android apps', 'APIs', 'Real-time systems', 'CMS builds', 'SEO-ready sites']

// Local time in Surat. Empty on the server so the markup matches before hydration.
function useIndiaTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])
  return time
}

// Counts up from 0 the first time it scrolls into view
const CountUp = ({ to, suffix = '' }: Readonly<{ to: number; suffix?: string }>) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView || !ref.current) return
    const el = ref.current
    const controls = animate(0, to, {
      duration: 1.6,
      ease,
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`),
    })
    return () => controls.stop()
  }, [inView, to, suffix])
  return (
    <span ref={ref}>
      {to}
      {suffix}
    </span>
  )
}

const stats = [
  { value: 21, suffix: '', label: 'Android apps shipped to Google Play' },
  { value: 2, suffix: '+', label: 'Years building production software' },
  { value: 11, suffix: '', label: 'Projects across web & mobile' },
]

const Hero = ({ isOpenToWork }: Readonly<{ isOpenToWork: boolean }>) => {
  const time = useIndiaTime()
  const sectionRef = useRef<HTMLElement>(null)
  const frame = useRef(0)

  // Spotlight that follows the pointer across the hero, one update per frame
  const onPointerMove = (e: React.PointerEvent) => {
    const el = sectionRef.current
    if (!el || e.pointerType !== 'mouse') return
    const { clientX, clientY } = e
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--sx', `${clientX - r.left}px`)
      el.style.setProperty('--sy', `${clientY - r.top}px`)
    })
  }

  const spec = [
    { label: 'Now', value: 'MERN Stack Developer at Sparkle Infotech' },
    { label: 'Stack', value: 'Next.js · Node.js · MongoDB · React Native' },
    { label: 'Based', value: `Surat, India${time ? ` · ${time} IST` : ''}` },
  ]

  return (
    <section id="home" ref={sectionRef} onPointerMove={onPointerMove} className="relative overflow-hidden pt-24 sm:pt-32">
      {/* Grid, faded at the edges, lit up around the pointer */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_30%,transparent_80%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(520px circle at var(--sx, 70%) var(--sy, 30%), color-mix(in oklab, var(--color-highlight) 10%, transparent), transparent 60%)',
        }}
      />

      <div className="relative mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <div className="glass rise inline-flex items-center gap-3 rounded-full py-1.5 pl-2 pr-4">
          {isOpenToWork ? (
            <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-highlight px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-on-highlight">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-soft-pulse absolute inline-flex h-full w-full rounded-full bg-on-highlight" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-on-highlight" />
              </span>
              Open to work
            </span>
          ) : (
            <span className="rounded-full bg-highlight px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-on-highlight">Hi</span>
          )}
          <span className="text-sm text-muted">Utkarsh Sorathia · Full stack &amp; mobile app developer</span>
        </div>

        <h1 className="mt-8 font-display text-[2.2rem] font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-[3.6rem] lg:text-[4.6rem] xl:text-[5.4rem]">
          <WordsUp text="I build web &" delay={0} />
          <br />
          <WordsUp text="mobile apps" delay={0.08} />
          <br />
          <span className="whitespace-nowrap">
            <WordsUp text="that" delay={0.16} />
            <em
              className="pop-in ml-1 inline-block font-serif font-normal normal-case italic text-highlight"
              style={{ animationDelay: '0.24s' }}
            >
              ship.
            </em>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem] lg:items-end">
          {/* No entrance animation: this is the first large text to paint, so
              it's what the browser measures as the page's main content (LCP) */}
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Full stack developer working with Next.js, the MERN stack and React Native. I take products from the
              first API to the store listing, and look after them once they&apos;re live.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-4">
              <Magnetic>
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-bold text-on-accent sm:px-7 sm:py-4 sm:text-base shadow-[0_0_40px_-8px_var(--fx-glow)] transition-shadow hover:shadow-[0_0_60px_-4px_var(--fx-glow)]"
                >
                  Hire me
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </Link>
              </Magnetic>
              <Magnetic strength={0.2}>
                <Link
                  href="/#projects"
                  className="glass glass-lite group inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-ink sm:px-6 sm:py-4 sm:text-base"
                >
                  See the work
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </Link>
              </Magnetic>
              <a
                href="/Utkarsh-Sorathia-CV.pdf"
                download="UtkarshSorathia.pdf"
                aria-label="Download résumé (PDF)"
                className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-3.5 max-[430px]:px-3.5 text-sm font-medium text-ink transition-colors hover:border-highlight hover:text-highlight sm:px-5 sm:py-4 sm:text-base"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                {/* Icon-only on narrow phones so all three buttons stay on one line */}
                <span className="max-[430px]:hidden">Résumé</span>
              </a>
            </div>
          </div>

          <div className="rise" style={{ animationDelay: '0.3s' }}>
            <GlassCard tilt frost as="aside" className="p-6">
              <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Spec sheet</span>
                <span className="font-mono text-[11px] text-highlight">v2026</span>
              </div>
              <dl className="space-y-4">
                {spec.map((row) => (
                  <div key={row.label} className="grid grid-cols-[4.5rem_1fr] gap-3">
                    <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-widest text-muted">{row.label}</dt>
                    <dd className="text-[15px] leading-snug text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </div>
        </div>

        <div className="rise mt-10 grid grid-cols-3 gap-2 sm:gap-3" style={{ animationDelay: '0.35s' }}>
          {stats.map((s) => (
            <GlassCard key={s.label} className="px-3.5 py-4 sm:px-6 sm:py-5">
              <p className="font-display text-3xl font-extrabold text-highlight sm:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Two crossing ticker bands. `duration` is per pass of the list, so it's set
          in proportion to each list's width to keep both at the same speed (~68px/s):
          "doing" is ~1220px per pass, "stack" ~2190px. Re-balance if the lists change. */}
      <div className="relative mt-10 h-36 overflow-x-clip sm:mt-12">
        <div className="glass absolute inset-x-[-5%] top-[30%] -translate-y-1/2 rotate-[3deg] sm:top-1/2 sm:rotate-[2.5deg] py-3 font-display text-lg font-bold uppercase text-muted">
          <Marquee items={doing} reverse duration={18} repeat={3} />
        </div>
        <div className="absolute inset-x-[-5%] top-[70%] -translate-y-1/2 -rotate-[3deg] bg-highlight sm:top-1/2 sm:-rotate-[2.5deg] py-3 font-display text-lg font-extrabold uppercase text-on-highlight">
          <Marquee items={stack} duration={32} repeat={2} />
        </div>
      </div>
    </section>
  )
}

export default Hero
