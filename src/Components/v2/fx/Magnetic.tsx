'use client'

import { useRef } from 'react'
import { motion, useSpring } from 'framer-motion'

// Pulls its child a little towards the pointer while hovered
const Magnetic = ({ children, strength = 0.35 }: Readonly<{ children: React.ReactNode; strength?: number }>) => {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 220, damping: 14, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 14, mass: 0.4 })

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

export default Magnetic
