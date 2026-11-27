'use client'

import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

// Fades and lifts its children in the first time they scroll into view
export const Reveal = ({
  children,
  delay = 0,
  className,
}: Readonly<{ children: React.ReactNode; delay?: number; className?: string }>) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.6, delay, ease }}
  >
    {children}
  </motion.div>
)

// Slides each word up from behind a mask, one after another (CSS, so it runs
// before hydration). The text stays a single string for screen readers and
// search engines.
export const WordsUp = ({
  text,
  className,
  delay = 0,
  stagger = 0.04,
}: Readonly<{ text: string; className?: string; delay?: number; stagger?: number }>) => (
  <span className={className}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span className="word-up" style={{ animationDelay: `${delay + i * stagger}s` }}>
            {word}&nbsp;
          </span>
        </span>
      ))}
    </span>
  </span>
)
