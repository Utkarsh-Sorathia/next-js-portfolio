'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useChristmas } from '@/Components/seasonal/christmas/ChristmasContext'

const ReadingProgressBar = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Christmas: candy-cane stripes. Revealed with clip-path instead of scaleX so the
  // stripes keep their shape instead of being squashed at low progress.
  const { decor } = useChristmas()
  const clipPath = useTransform(scaleX, (v) => `inset(0 ${((1 - v) * 100).toFixed(2)}% 0 0)`)

  // Only show progress bar if some scroll is possible
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setShow(document.documentElement.scrollHeight > window.innerHeight)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!show) return null

  if (decor) {
    return (
      <motion.div
        className="xmas-candy-progress fixed top-0 left-0 right-0 z-[9999]"
        style={{ clipPath }}
        aria-hidden="true"
      />
    )
  }

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-[var(--primaryColor)] origin-left z-[9999]"
      style={{ scaleX }}
    />
  )
}

export default ReadingProgressBar
