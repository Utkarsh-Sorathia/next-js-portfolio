'use client'

import { useRef } from 'react'
import { motion, useSpring } from 'framer-motion'
import { cn } from '@/utils/cn'

// Glass card with a pointer-following spotlight and highlight edge.
// `frost` turns on the real backdrop blur (use it for a few floating cards
// only); `tilt` adds a small 3D lean towards the pointer. Layout classes for
// the content (flex, gap, …) go in `contentClassName`.
const GlassCard = ({
  children,
  className,
  tilt = false,
  frost = false,
  as = 'div',
  contentClassName,
}: Readonly<{
  children: React.ReactNode
  className?: string
  contentClassName?: string
  tilt?: boolean
  frost?: boolean
  as?: 'div' | 'article' | 'aside'
}>) => {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const rotateX = useSpring(0, { stiffness: 160, damping: 16 })
  const rotateY = useSpring(0, { stiffness: 160, damping: 16 })
  const Tag = motion[as]

  const onPointerMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const { clientX, clientY } = e
    // At most one update per frame
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      const x = clientX - r.left
      const y = clientY - r.top
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      if (tilt) {
        rotateY.set((x / r.width - 0.5) * 8)
        rotateX.set(-(y / r.height - 0.5) * 8)
      }
    })
  }

  const onPointerLeave = () => {
    cancelAnimationFrame(frame.current)
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <Tag
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={cn('glass group/glass relative overflow-hidden rounded-3xl', !frost && 'glass-lite', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glass:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--color-highlight) 12%, transparent), transparent 45%)',
        }}
      />
      <div aria-hidden="true" className="glass-edge opacity-0 transition-opacity duration-300 group-hover/glass:opacity-100" />
      <div className={cn('relative h-full', contentClassName)}>{children}</div>
    </Tag>
  )
}

export default GlassCard
