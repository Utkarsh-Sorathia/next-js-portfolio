'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';

// The chat window (AI SDK + markdown renderer) is the heaviest client code on the
// site, so it's only downloaded when the visitor shows intent to open it.
const loadChatPanel = () => import('./ChatPanel');
const ChatPanel = dynamic(loadChatPanel, { ssr: false });
const preloadChatPanel = () => { void loadChatPanel(); };

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  // Mount the panel on first open and keep it mounted so the conversation survives closing.
  const [hasOpened, setHasOpened] = useState(false);
  const [isNudgeVisible, setIsNudgeVisible] = useState(false);
  const [hasSeenNudge, setHasSeenNudge] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Initial nudge timer (shows after 4s)
  useEffect(() => {
    if (isOpen || hasSeenNudge) return;

    const timer = setTimeout(() => {
      setIsNudgeVisible(true);
      setHasSeenNudge(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, [isOpen, hasSeenNudge]);

  // Auto-hide nudge timer (hides after 5s)
  useEffect(() => {
    if (!isNudgeVisible) return;

    const timer = setTimeout(() => {
      setIsNudgeVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [isNudgeVisible]);

  // Track scroll for dynamic positioning
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showScrollTop = scrollY > 400;

  // Offset accounts for the scroll-to-top button height (60px) + gap (16px)
  const SCROLL_TOP_BUTTON_OFFSET = '76px';
  const DEFAULT_BOTTOM = '16px';

  return (
    <div
      className="fixed right-4 z-9999 flex flex-col items-end gap-3 transition-[bottom] duration-300"
      style={{
        bottom: showScrollTop ? SCROLL_TOP_BUTTON_OFFSET : DEFAULT_BOTTOM
      }}
    >
      {/* Chat Window */}
      {hasOpened && <ChatPanel isOpen={isOpen} onClose={() => setIsOpen(false)} />}

      <div className="relative flex items-center justify-end">
        {/* Nudge Bubble */}
        <AnimatePresence>
          {isNudgeVisible && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, x: 20, scale: 0.9 }}
              role="status"
              className="glass group absolute bottom-0 right-full mb-0 mr-3 whitespace-nowrap rounded-2xl bg-canvas/90 px-3.5 py-2.5 sm:bottom-full sm:right-0 sm:mb-3 sm:mr-0"
            >
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-white">
                  <Image
                    src="/android-chrome-192x192.png"
                    alt="AI Assistant Icon"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="mb-1 font-mono text-[10px] uppercase leading-none tracking-widest text-highlight">AI assistant</span>
                  <span className="text-xs font-semibold leading-tight text-ink">Ask me about Utkarsh</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle Button */}
        <motion.button
          onMouseEnter={() => { preloadChatPanel(); if (!isOpen) setIsNudgeVisible(true); }}
          onFocus={preloadChatPanel}
          onTouchStart={preloadChatPanel}
          onMouseLeave={() => !isOpen && setIsNudgeVisible(false)}
          whileTap={{ scale: 0.95 }}
          onClick={() => { setHasOpened(true); setIsOpen(!isOpen); }}
          className="z-50 grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-ink text-canvas shadow-[0_12px_30px_-10px_rgb(0_0_0/0.45)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Image src="/chatbot-icon.webp" alt="" width={48} height={48} className="h-full w-full object-cover" />}
        </motion.button>
      </div>
    </div>
  );
}
