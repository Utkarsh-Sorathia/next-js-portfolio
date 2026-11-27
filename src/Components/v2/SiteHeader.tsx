'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useKBar } from 'kbar'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, X } from 'lucide-react'
import { cn } from '@/utils/cn'

// Section links are absolute (/#…) so they also work from /blogs and /privacy
const links = [
  // Same order as the sections on the home page
  { name: 'Work', href: '/#projects' },
  { name: 'About', href: '/#about' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Services', href: '/#services' },
  { name: 'Stack', href: '/#skills' },
  { name: 'Writing', href: '/blogs' },
]

const SiteHeader = () => {
  const pathname = usePathname()
  const { query } = useKBar()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isMac, setIsMac] = useState(false)

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad|iPod/.test(navigator.platform))
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname])

  const openPalette = () => {
    setOpen(false)
    query.toggle()
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[9999] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to main content
      </a>
      <header className="fixed inset-x-0 top-0 z-[5000] px-3 pt-3 sm:pt-4">
        <div
          className={cn(
            'mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full pl-5 pr-2 transition-all duration-500',
            scrolled || open ? 'glass bg-canvas/85' : 'border border-transparent'
          )}
        >
          <Link href="/" className="flex items-center gap-2.5 text-ink" aria-label="Utkarsh Sorathia — home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-highlight font-display text-[11px] font-extrabold tracking-tighter text-on-highlight">
              US
            </span>
            <span className="hidden font-display text-sm font-bold uppercase tracking-wider sm:inline">Utkarsh Sorathia</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:bg-glass hover:text-ink xl:px-4"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={openPalette}
              className="flex items-center gap-1 rounded-full px-3 py-2 font-mono text-[11px] text-muted transition-colors hover:bg-glass hover:text-ink max-sm:h-10 max-sm:w-10 max-sm:justify-center max-sm:px-0 max-sm:text-ink"
              aria-label="Search the site (command palette)"
            >
              {/* Phones have no keyboard shortcut, so show a search icon there */}
              <Search className="h-[18px] w-[18px] sm:hidden" aria-hidden="true" />
              <kbd className="hidden font-mono sm:inline">{isMac ? '⌘' : 'Ctrl'}</kbd>
              <kbd className="hidden font-mono sm:inline">K</kbd>
            </button>
            <Link
              href="/#contact"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-on-accent transition-transform hover:scale-[1.04] active:scale-95"
            >
              Hire me
            </Link>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="glass mx-auto mt-2 max-h-[calc(100vh-6rem)] max-w-6xl overflow-y-auto rounded-3xl bg-canvas/95 p-3 lg:hidden"
            >
              {links.map((link, i) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between rounded-2xl px-4 py-3 text-ink transition-colors hover:bg-glass"
                >
                  <span className="font-display text-2xl font-bold">{link.name}</span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

export default SiteHeader
