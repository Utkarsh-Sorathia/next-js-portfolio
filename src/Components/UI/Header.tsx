'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { INavItem } from '@/interfaces'
import Image from 'next/image'
import { useKBar } from 'kbar'
import { Command, BookOpen, Menu, X } from 'lucide-react'
import SantaHat from '@/Components/seasonal/christmas/SantaHat'
import ChristmasLights from '@/Components/seasonal/christmas/ChristmasLights'
import SnowCap from '@/Components/seasonal/christmas/SnowCap'
import HeadingDecor from '@/Components/seasonal/christmas/HeadingDecor'
import LinkOrnament from '@/Components/seasonal/christmas/LinkOrnament'
import CandyMenuIcon from '@/Components/seasonal/christmas/CandyMenuIcon'
import { useChristmas } from '@/Components/seasonal/christmas/ChristmasContext'
import NavbarGarland from '@/Components/seasonal/christmas/NavbarGarland'
import { MenuDivider, MenuScene } from '@/Components/seasonal/christmas/MobileMenuDecor'

const Header = ({
  navItems,
  className,
}: {
  navItems: INavItem[]
  className?: string
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const { query } = useKBar();
  const { decor } = useChristmas();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad|iPod/.test(navigator.platform));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    // Close the mobile menu immediately
    setIsOpen(false);

    // Specific logic for Home link
    if (link === '/') {
      if (pathname === '/') {
        // If there's a hash, clear it using the router
        if (window.location.hash) {
          router.push('/');
        }
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        e.preventDefault();
      }
    }
  };

  const isAtTop = !scrolled && pathname === '/';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[var(--primaryColor)] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:font-semibold"
      >
        Skip to main content
      </a>
    <header className={cn(
      "fixed top-0 left-0 right-0 z-[5000] transition-all duration-300",
      isAtTop 
        ? "bg-transparent border-transparent py-2" 
        : "bg-[#050505]/80 backdrop-blur-md border-b border-white/5 py-0",
      className
    )}>
      {/* Top Bar Container */}
      <div className="container mx-auto px-4 md:px-6 py-5 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="flex items-center gap-3 shrink-0 group cursor-pointer"
        >
          <div className="relative w-10 h-10 shrink-0">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 group-hover:border-[var(--primaryColor)] transition-all">
              <Image
                src="/android-chrome-192x192.png"
                alt="Utkarsh Sorathia"
                fill
                sizes="40px"
                priority
                className="object-cover"
              />
            </div>
            <SantaHat variant="nav" />
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-base md:text-xl font-bold text-[var(--primaryColor)] leading-tight transition-colors">
              <span className="xmas-heading">
                Utkarsh Sorathia
                <HeadingDecor line={false} />
              </span>
            </span>
            <span className="text-[10px] md:text-[11px] uppercase font-semibold text-[var(--textColorLight)] tracking-[0.15em] mt-1 group-hover:text-zinc-400 transition-colors">
              Full Stack Developer
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-10 transition-all" aria-label="Main navigation">
          {navItems.map((item, idx) => {
            const isActive = pathname === item.link;
            return (
              <Link
                key={idx}
                href={item.link}
                onClick={(e) => handleNavClick(e, item.link)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  "relative text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap",
                  isActive ? "text-white" : "text-[var(--textColorLight)] hover:text-white"
                )}
              >
                <LinkOrnament variant="nav" index={idx} active={isActive} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4 xl:gap-6">
          {/* Blogs Button (Desktop) */}
          <Link
            href="/blogs"
            className="relative overflow-hidden hidden sm:flex items-center gap-2 px-3 xl:px-4 py-2 rounded-lg bg-zinc-900 border border-white/10 text-white text-sm font-semibold hover:bg-zinc-800 transition-all"
            title="Blogs"
            aria-label="Read my blogs"
          >
            <SnowCap size="sm" />
            <BookOpen className="w-4 h-4" />
            <span className="hidden xl:inline">Blogs</span>
          </Link>

          {/* Search Button */}
          <button
            onClick={() => {
              setIsOpen(false);
              query.toggle();
            }}
            className="relative overflow-hidden flex items-center gap-2 px-2.5 xl:px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/20 text-zinc-300 hover:text-white transition-all group shadow-[0_0_15px_rgba(0,0,0,0.5)] active:scale-95"
            aria-label="Open search command palette"
          >
            <SnowCap size="sm" />
            <div className="flex items-center gap-2">
              <Command className="w-4 h-4 text-[var(--primaryColor)]" />
              <span className="hidden sm:inline xl:hidden text-xs font-semibold">Search</span>
              <span className="hidden xl:inline text-xs font-semibold">Search...</span>
            </div>
            <div className="hidden xl:flex items-center gap-1 opacity-60">
              <kbd className="bg-zinc-800 px-1 py-0.5 rounded text-[9px] font-bold border border-white/5">{isMac ? '⌘' : 'Ctrl'}</kbd>
              <kbd className="bg-zinc-800 px-1 py-0.5 rounded text-[9px] font-bold border border-white/5">K</kbd>
            </div>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-1.5 text-zinc-400 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {decor ? (
              <CandyMenuIcon open={isOpen} />
            ) : isOpen ? (
              <X className="w-6 h-6 text-[var(--primaryColor)]" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="region"
            aria-label="Mobile menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden relative bg-[#050505] border-t border-white/5 overflow-hidden"
          >
            <nav className="relative z-1 flex flex-col py-2 items-center text-center px-6" aria-label="Mobile navigation">
              {navItems.map((item, idx) => {
                const isActive = pathname === item.link;
                return (
                  <Link
                    key={idx}
                    href={item.link}
                    onClick={(e) => handleNavClick(e, item.link)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      "text-lg font-medium transition-all py-3 w-full block rounded-lg hover:bg-white/5 active:bg-white/10",
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    )}
                  >
                    <span className="relative inline-block">
                      <LinkOrnament variant="menu" index={idx} active={isActive} />
                      {item.name}
                    </span>
                  </Link>
                );
              })}
              {/* Add Blogs link for mobile drawer */}
              <Link
                href="/blogs"
                onClick={(e) => handleNavClick(e, '/blogs')}
                aria-current={pathname === '/blogs' ? 'page' : undefined}
                className={cn(
                  "relative text-lg font-medium transition-all py-3 w-full block rounded-lg hover:bg-[var(--primaryColor)]/5 active:bg-[var(--primaryColor)]/10 border-t border-white/5",
                  pathname === '/blogs' ? "text-white bg-[var(--primaryColor)]/10" : "text-[var(--primaryColor)]"
                )}
              >
                <MenuDivider />
                <span className="relative inline-block">
                  <LinkOrnament variant="menu" index={navItems.length} active={pathname === '/blogs'} />
                  Blogs
                </span>
              </Link>
            </nav>
            <MenuScene />
          </motion.div>
        )}
      </AnimatePresence>
      <NavbarGarland />
      <ChristmasLights />
    </header>
    </>
  )
}

export default Header

