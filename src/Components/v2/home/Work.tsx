'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import projects from '@/data/projects'
import { ProjectType } from '@/interfaces'
import SectionHeading from '@/Components/v2/SectionHeading'
import GlassCard from '@/Components/v2/fx/GlassCard'
import { cn } from '@/utils/cn'

const typeLabel: Record<ProjectType, string> = {
  [ProjectType.JobWork]: 'Professional',
  [ProjectType.Personal]: 'Personal',
  [ProjectType.Freelance]: 'Freelance',
}

const INITIAL = 6

// First sentence only; the full write-up is too long for a card
const summary = (text: string) => text.split(/(?<=\.)\s/)[0]

// Bento rhythm for the first six cards: wide, narrow, narrow, wide, …
const span = (i: number) => (i % 4 === 0 || i % 4 === 3 ? 'md:col-span-7' : 'md:col-span-5')

const Work = () => {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? projects : projects.slice(0, INITIAL)

  return (
    <section id="projects" className="relative scroll-mt-24">
      <div className="mx-auto max-w-[84rem] px-4 py-8 sm:px-6 lg:px-10">
        <SectionHeading
          index="01"
          kicker="Selected work"
          title="Built, shipped,"
          accent="still running."
          intro="Production apps on Google Play, client systems and my own experiments."
        />

        <ul className="mt-10 grid gap-4 md:grid-cols-12">
          <AnimatePresence initial={false}>
            {visible.map((project, i) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={cn('flex', span(i))}
              >
                <GlassCard as="article" className="w-full p-7 sm:p-8" contentClassName="flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-5xl font-extrabold text-outline opacity-60 transition-opacity group-hover/glass:opacity-100">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full border border-glass-line px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted">
                      {typeLabel[project.projectType ?? ProjectType.Personal]}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">{project.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{summary(project.description)}</p>

                  {project.tags && (
                    <ul className="mt-6 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-glass px-2.5 py-1 font-mono text-[11px] text-muted">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto flex items-center gap-3 pt-8">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-on-accent"
                      >
                        Open
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:rotate-45" />
                        <span className="sr-only">{project.title}</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-glass-line px-4 py-2 text-sm text-ink transition-colors hover:bg-glass"
                      >
                        <Github className="h-4 w-4" /> Code
                        <span className="sr-only">for {project.title}</span>
                      </a>
                    )}
                  </div>
                </GlassCard>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {projects.length > INITIAL && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="glass glass-lite rounded-full px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:text-highlight"
            >
              {showAll ? 'Show fewer' : `Show all ${projects.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Work
