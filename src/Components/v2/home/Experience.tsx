'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import experience from '@/data/experience'
import SectionHeading from '@/Components/v2/SectionHeading'
import GlassCard from '@/Components/v2/fx/GlassCard'
import { Reveal } from '@/Components/v2/fx/Reveal'

const Experience = () => {
  const listRef = useRef<HTMLDivElement>(null)
  // The timeline rail fills in as the list scrolls through the viewport
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <section id="experience" className="relative scroll-mt-24">
      <div className="mx-auto max-w-[84rem] px-4 py-8 sm:px-6 lg:px-10">
        <SectionHeading index="03" kicker="Experience" title="Where I've" accent="been building." />

        <div ref={listRef} className="relative mt-10 pl-8 sm:pl-12">
          <div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line sm:left-[11px]" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-highlight sm:left-[11px]"
          />

          <ol className="space-y-6">
            {experience.map((job, i) => {
              const current = job.endDate === 'Present'
              return (
                <li key={`${job.company}-${job.startDate}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-8 grid h-[15px] w-[15px] place-items-center rounded-full border border-highlight bg-canvas sm:-left-12 sm:h-[23px] sm:w-[23px]"
                  >
                    <span className={current ? 'h-2 w-2 rounded-full bg-highlight sm:h-2.5 sm:w-2.5' : 'h-1.5 w-1.5 rounded-full bg-line'} />
                  </span>

                  <Reveal delay={i * 0.05}>
                    <GlassCard as="article" className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-widest text-muted">
                            {job.startDate} — {job.endDate}
                            {current && <span className="ml-3 rounded-full bg-highlight px-2 py-0.5 text-[10px] text-on-highlight">Now</span>}
                          </p>
                          <h3 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">{job.position}</h3>
                          <p className="mt-1 text-muted">
                            {job.companyLink ? (
                              <a
                                href={job.companyLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-highlight"
                              >
                                {job.company} <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <span className="font-medium text-ink">{job.company}</span>
                            )}
                            {job.location && <span> · {job.location}</span>}
                          </p>
                        </div>
                      </div>

                      <ul className="mt-6 space-y-3">
                        {job.description.map((point) => (
                          <li key={point} className="flex gap-3 leading-relaxed text-muted">
                            <span aria-hidden="true" className="mt-[0.65em] h-1 w-3 shrink-0 rounded-full bg-highlight/60" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Experience
