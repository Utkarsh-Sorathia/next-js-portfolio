'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue } from 'framer-motion'
import { useChristmas } from '@/Components/seasonal/christmas/ChristmasContext'

// Elements that get the hover state (cursor grows + glows).
const INTERACTIVE =
  'a, button, [role="button"], label, summary, select, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], [data-cursor="hover"]'
// Elements where the native text caret is shown instead of the custom cursor.
const TEXT_ENTRY =
  'textarea, [contenteditable="true"], input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"])'

const SPARK_COLORS = ['#F5C76B', '#FFF3D1', '#ffffff', '#F5C76B']
const MAX_SPARKS = 24

const Snowflake = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
    <g stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none">
      {[0, 60, 120].map((r) => (
        <g key={r} transform={`rotate(${r} 12 12)`}>
          <path d="M12 2 V22" />
          <path d="M9.5 4.5 L12 7 L14.5 4.5" />
          <path d="M9.5 19.5 L12 17 L14.5 19.5" />
        </g>
      ))}
    </g>
  </svg>
)

const CustomCursor = () => {
  const { decor } = useChristmas()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [overText, setOverText] = useState(false)
  const [pressed, setPressed] = useState(false)
  const trailRef = useRef<HTMLDivElement>(null)
  const festiveRef = useRef(decor)
  useEffect(() => {
    festiveRef.current = decor
  }, [decor])

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    document.documentElement.classList.add('has-custom-cursor')

    let lastSpark = 0
    let lastX = 0
    let lastY = 0

    const spawnSpark = (x: number, y: number) => {
      const trail = trailRef.current
      if (!trail || trail.childElementCount >= MAX_SPARKS) return
      const s = document.createElement('span')
      s.className = 'xmas-cursor-spark'
      const size = 3 + Math.random() * 3
      s.style.left = `${x + (Math.random() - 0.5) * 10}px`
      s.style.top = `${y + (Math.random() - 0.5) * 10}px`
      s.style.width = `${size}px`
      s.style.height = `${size}px`
      s.style.background = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)]
      s.addEventListener('animationend', () => s.remove(), { once: true })
      trail.appendChild(s)
    }

    const onMove = (e: MouseEvent) => {
      setVisible(true)
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)

      if (festiveRef.current && !motionQuery.matches) {
        const now = performance.now()
        const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY)
        if (now - lastSpark > 40 && dist > 8) {
          lastSpark = now
          lastX = e.clientX
          lastY = e.clientY
          spawnSpark(e.clientX, e.clientY)
        }
      }
    }

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null
      if (!el || !el.closest) return
      const text = !!el.closest(TEXT_ENTRY)
      setOverText(text)
      setHovering(!text && !!el.closest(INTERACTIVE))
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [mouseX, mouseY])

  if (!enabled) return null

  const show = visible && !overText
  const scale = pressed ? 0.75 : hovering ? 1.35 : 1

  return (
    <div aria-hidden="true" className="pointer-events-none">
      {decor && <div ref={trailRef} className="fixed inset-0 z-[999998] pointer-events-none overflow-hidden" />}

      {/* Dot / snowflake: follows the pointer 1:1 */}
      <motion.div
        className="fixed top-0 left-0 z-[999999] pointer-events-none"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: show ? 1 : 0,
        }}
      >
        {decor ? (
          <div
            className={`xmas-cursor-flake transition-transform duration-150 ${hovering ? 'is-hover' : ''}`}
            style={{ transform: `scale(${scale})` }}
          >
            <Snowflake />
          </div>
        ) : (
          <div
            className={`w-2.5 h-2.5 rounded-full bg-[var(--primaryColor)] border border-white/30 transition-[transform,box-shadow] duration-150 ${
              hovering ? 'shadow-[0_0_14px_4px_rgba(67,97,238,0.55)]' : 'shadow-[0_0_10px_rgba(67,97,238,0.5)]'
            }`}
            style={{ transform: `scale(${scale})` }}
          />
        )}
      </motion.div>
    </div>
  )
}

export default CustomCursor
