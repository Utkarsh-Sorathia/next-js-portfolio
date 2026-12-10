'use client';

import { useEffect } from 'react';
import { useChristmas } from './ChristmasContext';

const AWAY_TITLE = '🎄 Come back soon!';
const FESTIVE_ICON = '/xmas-favicon.svg';

/**
 * Festive browser tab: swaps the favicon for a little Christmas tree and, while the
 * visitor is on another tab, changes the title to a friendly "come back" message.
 * Both are restored on cleanup (theme switched off, cutoff passed, route unmount).
 */
export default function FestiveTab() {
  const { decor } = useChristmas();

  // Favicon (also catches icon links Next.js adds to <head> after this runs)
  useEffect(() => {
    if (!decor) return;
    const originals = new Map<HTMLLinkElement, { href: string; type: string; sizes: string | null }>();
    const swap = () => {
      document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]').forEach((l) => {
        if (originals.has(l)) return;
        originals.set(l, { href: l.getAttribute('href') ?? '', type: l.type, sizes: l.getAttribute('sizes') });
        l.href = FESTIVE_ICON;
        l.type = 'image/svg+xml';
        l.removeAttribute('sizes');
      });
    };
    swap();
    const mo = new MutationObserver(swap);
    mo.observe(document.head, { childList: true });
    return () => {
      mo.disconnect();
      originals.forEach((o, l) => {
        l.setAttribute('href', o.href);
        l.type = o.type;
        if (o.sizes) l.setAttribute('sizes', o.sizes);
      });
    };
  }, [decor]);

  // "Come back soon!" title while the tab is hidden
  useEffect(() => {
    if (!decor) return;
    let saved: string | null = null;
    const onVisibility = () => {
      if (document.hidden) {
        if (document.title !== AWAY_TITLE) saved = document.title;
        document.title = AWAY_TITLE;
      } else if (saved !== null) {
        if (document.title === AWAY_TITLE) document.title = saved;
        saved = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (saved !== null && document.title === AWAY_TITLE) document.title = saved;
    };
  }, [decor]);

  return null;
}
