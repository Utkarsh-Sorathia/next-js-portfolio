'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from '@/app/blog.module.css';
import Image from 'next/image';
import { useChristmas } from '@/Components/seasonal/christmas/ChristmasContext';

const BlogButton = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isNudgeVisible, setIsNudgeVisible] = useState(false);
  const [hasSeenNudge, setHasSeenNudge] = useState(false);
  const pathname = usePathname();
  const { decor } = useChristmas();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initial nudge timer (shows after 12s)
  useEffect(() => {
    if (hasSeenNudge) return;

    const timer = setTimeout(() => {
      setIsNudgeVisible(true);
      setHasSeenNudge(true);
    }, 12000);

    return () => clearTimeout(timer);
  }, [hasSeenNudge]);

  // Auto-hide nudge timer (hides after 5s)
  useEffect(() => {
    if (!isNudgeVisible) return;

    const timer = setTimeout(() => {
      setIsNudgeVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [isNudgeVisible]);

  // Don't show button on main blogs listing page
  if (pathname === '/blogs') {
    return null;
  }

  return (
    <>
      {/* Mobile: Bottom Right */}
      <div
        className="fixed sm:hidden right-4 z-4999 transition-all duration-300"
        style={{
          // Christmas: extra room for the chat button's Santa hat and this bauble's cap/hook.
          bottom: scrollY > 400 ? (decor ? '160px' : '144px') : (decor ? '88px' : '76px'),
        }}
      >
        <div className="relative flex items-center justify-end">
          {/* Nudge Bubble */}
          <AnimatePresence>
            {isNudgeVisible && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="bg-zinc-800 px-3.5 py-2.5 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-zinc-700 absolute whitespace-nowrap bottom-full mb-3 right-0"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center shrink-0 text-(--primaryColor)">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-(--primaryColor) tracking-widest leading-none mb-1">Articles</span>
                    <span className="text-xs font-semibold text-zinc-100 leading-tight">Read Blogs! ✍️</span>
                  </div>
                </div>
                <div className="absolute -bottom-1.5 right-[18px] w-3 h-3 bg-zinc-800 border-r border-b border-zinc-700 rotate-45"></div>
              </motion.div>
            )}
          </AnimatePresence>

          <Link href="/blogs">
            <motion.button
              onTouchStart={() => setIsNudgeVisible(true)}
              onTouchEnd={() => setTimeout(() => setIsNudgeVisible(false), 2000)}
              whileTap={{ scale: 0.9 }}
              className={decor ? `${styles.blogBtn} xmas-bauble xmas-bauble--gold` : styles.blogBtn}
            >
              <Image src="/blog-icon.webp" alt="Blog" width={24} height={24} />
            </motion.button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default BlogButton;

