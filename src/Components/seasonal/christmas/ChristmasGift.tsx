'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useChristmas } from './ChristmasContext';
import { SnowBurst } from './SentCelebration';
import SnowCap from './SnowCap';
import { useHolidayMoment } from './useHolidayMoment';

/**
 * true:  the present arrives closed and the visitor taps it to reveal the note.
 * false: the earlier version, where the lid pops open by itself.
 */
const TAP_TO_OPEN = true;

const SHOW_AFTER_MS = 11_000;
const RETRY_MS = 3_000;
const STORAGE_KEY = 'xmas-gift-2026';

/** [wish on the closed present, wish under the note] for each part of the holidays. */
const WISHES = {
  christmas: ['Merry Christmas!', 'Merry Christmas & Happy New Year', '🎄'],
  holidays: ['Happy Holidays!', 'Happy Holidays & a wonderful 2027', '🎄'],
  newyear: ['Happy New Year 2027!', 'Wishing you a wonderful 2027', '🎉'],
} as const;

const alreadySeen = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false; // storage blocked: just show the gift
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // storage blocked: the gift may come back on the next page load
  }
};

/** No modal in the admin panel, or on blog posts: people are reading, and Google can rank
 * mobile pages with popups lower. */
const isGiftFreePath = (path: string) => path.startsWith('/admin') || path.startsWith('/blogs/');

/** Don't interrupt someone who is typing, chatting, searching or on another tab. */
const isBusy = () =>
  document.hidden ||
  !!document.activeElement?.closest('input, textarea, select, [contenteditable="true"]') ||
  !!document.querySelector('[role="combobox"]') || // search palette
  !!document.querySelector('[aria-label="Close AI Assistant"][aria-expanded="true"]');

function GiftBox() {
  return (
    <svg className="xmas-gift__box" viewBox="0 0 64 68" aria-hidden="true" focusable="false">
      {/* box */}
      <path d="M8 32 H56 V60 Q56 64 52 64 H12 Q8 64 8 60 Z" fill="#DC5252" />
      <path d="M44 32 H56 V60 Q56 64 52 64 H44 Z" fill="#000" opacity="0.14" />
      <rect x="27" y="32" width="10" height="32" fill="#F5C76B" />
      <rect x="8" y="32" width="48" height="3" fill="#000" opacity="0.2" />
      {/* lid + bow */}
      <g className="xmas-gift__lid">
        <rect x="4" y="22" width="56" height="11" rx="2.5" fill="#E86A6A" />
        <rect x="27" y="22" width="10" height="11" fill="#FFDD94" />
        <path d="M32 22 C20 22 12 17 15 10 C18 4 28 9 32 22 Z" fill="#F5C76B" />
        <path d="M32 22 C44 22 52 17 49 10 C46 4 36 9 32 22 Z" fill="#E3AF4B" />
        <path d="M32 21 C25 19 19 15 20 12 C22 10 28 14 32 21 Z" fill="#A8782C" opacity="0.55" />
        <path d="M32 21 C39 19 45 15 44 12 C42 10 36 14 32 21 Z" fill="#A8782C" opacity="0.55" />
        <circle cx="32" cy="20.5" r="3.6" fill="#FFE3A3" />
      </g>
    </svg>
  );
}

/**
 * Christmas / New Year note that opens as a centred modal ~11s after the visitor arrives,
 * with a present to tap open (see TAP_TO_OPEN). Shown once per visit (browser tab). Closes with the
 * X, the button, Escape or a click outside.
 */
export default function ChristmasGift() {
  const { decor } = useChristmas();
  const moment = useHolidayMoment();
  const [teaserWish, noteWish, wishEmoji] = WISHES[moment === 'holidays' || moment === 'newyear' ? moment : 'christmas'];
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(!TAP_TO_OPEN);
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const enabled = decor && !isGiftFreePath(pathname);
  const visible = enabled && open;
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!enabled || alreadySeen()) return;
    let timer: ReturnType<typeof setTimeout>;
    const tryOpen = () => {
      if (isBusy()) {
        timer = setTimeout(tryOpen, RETRY_MS);
        return;
      }
      markSeen();
      setOpened(!TAP_TO_OPEN);
      setOpen(true);
    };
    timer = setTimeout(tryOpen, SHOW_AFTER_MS);
    return () => {
      clearTimeout(timer);
      setOpen(false); // e.g. browser Back to a blog post while the note is open
    };
  }, [enabled]);

  // While open: keep keyboard focus and scrolling inside the modal, then hand focus back.
  useEffect(() => {
    const overlay = overlayRef.current;
    const card = cardRef.current;
    if (!visible || !overlay || !card) return;
    const previous = document.activeElement as HTMLElement | null;
    card.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const buttons = [...card.querySelectorAll('button')].filter(
        (b) => !b.disabled && getComputedStyle(b).visibility !== 'hidden',
      );
      const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
      e.preventDefault();
      const next = e.shiftKey ? (at <= 0 ? buttons.length - 1 : at - 1) : (at + 1) % buttons.length;
      buttons[next].focus();
    };
    // Blocks page scroll without hiding the scrollbar, which would make the page jump.
    const onScroll = (e: Event) => {
      const cardScrolls = card.scrollHeight > card.clientHeight && card.contains(e.target as Node);
      if (!cardScrolls) e.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('wheel', onScroll, { passive: false });
    overlay.addEventListener('touchmove', onScroll, { passive: false });
    return () => {
      document.removeEventListener('keydown', onKey);
      overlay.removeEventListener('wheel', onScroll);
      overlay.removeEventListener('touchmove', onScroll);
      previous?.focus?.({ preventScroll: true });
    };
  }, [visible, close]);

  const unwrap = () => {
    setOpened(true);
    // The present stops being a button, so move focus to the note (announced by screen readers).
    cardRef.current?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={overlayRef}
          className="xmas-gift"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div
            ref={cardRef}
            className={`xmas-gift__card${opened ? ' xmas-gift__card--open' : ''}${TAP_TO_OPEN ? '' : ' xmas-gift__card--auto'}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={opened ? 'xmas-gift-title' : 'xmas-gift-teaser'}
            aria-describedby={opened ? 'xmas-gift-text' : undefined}
            tabIndex={-1}
          >
            <SnowCap />
            <button type="button" className="xmas-gift__close" aria-label="Close" onClick={close}>
              <X size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="xmas-gift__present"
              aria-label="Open the present"
              disabled={opened}
              onClick={unwrap}
            >
              {opened && <SnowBurst delay={TAP_TO_OPEN ? 0.1 : 0.8} />}
              <GiftBox />
            </button>
            {/* Both screens share one grid cell, so the modal keeps its size when opened. */}
            <div className="xmas-gift__screens">
              {TAP_TO_OPEN && (
                <div className="xmas-gift__screen xmas-gift__screen--closed" aria-hidden={opened}>
                  <h2 id="xmas-gift-teaser" className="xmas-gift__title">You&apos;ve got a present!</h2>
                  <p className="xmas-gift__wish">
                    {teaserWish} <span aria-hidden="true">{wishEmoji}</span>
                  </p>
                  {/* Extra tap target; keyboard and screen readers use the present itself. */}
                  <p className="xmas-gift__hint" aria-hidden="true" onClick={unwrap}>Tap to open</p>
                </div>
              )}
              <div className="xmas-gift__screen xmas-gift__screen--open" aria-hidden={!opened}>
                <h2 id="xmas-gift-title" className="xmas-gift__title">What a cute way to find you here!</h2>
                <p id="xmas-gift-text" className="xmas-gift__text">
                  Since you stopped by, here are some blessings for you: good health, happy days and
                  plenty of reasons to smile.
                </p>
                <p className="xmas-gift__wish">
                  {noteWish} <span aria-hidden="true">{wishEmoji}</span>
                </p>
                <button type="button" className="xmas-gift__thanks" onClick={close}>
                  Thank you!
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
