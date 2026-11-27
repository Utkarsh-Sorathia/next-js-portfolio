'use client'

import { MotionConfig } from 'framer-motion'

// Fixed page backdrop (soft colour fields + grain) and motion defaults.
// reducedMotion="user" turns framer-motion transforms off when the visitor
// asks the OS for reduced motion; the CSS animations are handled in globals.
const Backdrop = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <MotionConfig reducedMotion="user">
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-canvas">
      <div className="aurora-blob a" />
      <div className="aurora-blob b" />
      <div className="grain" />
    </div>
    {children}
  </MotionConfig>
)

export default Backdrop
