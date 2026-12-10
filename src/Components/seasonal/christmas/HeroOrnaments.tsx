'use client';

import { useChristmas } from './ChristmasContext';

type Ornament = { side: 'left' | 'right'; offset: string; length: number; size: number; color: 'red' | 'gold' | 'green'; delay: number; desktopOnly?: boolean };

/** Positions are kept to the outer edges so they never sit behind the hero's text or buttons. */
const ORNAMENTS: Ornament[] = [
  { side: 'left', offset: '4%', length: 70, size: 26, color: 'red', delay: 0 },
  { side: 'left', offset: '9%', length: 125, size: 20, color: 'gold', delay: 0.8, desktopOnly: true },
  { side: 'left', offset: '14%', length: 40, size: 16, color: 'green', delay: 1.6 },
  { side: 'right', offset: '13%', length: 50, size: 18, color: 'gold', delay: 0.4 },
  { side: 'right', offset: '8%', length: 110, size: 24, color: 'green', delay: 1.2, desktopOnly: true },
  { side: 'right', offset: '3.5%', length: 80, size: 22, color: 'red', delay: 2 },
];

/** Baubles hanging from the navbar's light string over the hero, swaying gently. Decorative only. */
export default function HeroOrnaments() {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <div className="xmas-ornaments" aria-hidden="true">
      {ORNAMENTS.map((o, i) => (
        <span
          key={i}
          className={`xmas-ornament xmas-ornament--${o.color}${o.desktopOnly ? ' xmas-ornament--desktop' : ''}`}
          style={{
            [o.side]: o.offset,
            '--len': `${o.length}px`,
            '--size': `${o.size}px`,
            animationDelay: `${-o.delay}s`,
          } as React.CSSProperties}
        >
          <span className="xmas-ornament__string" />
          <span className="xmas-ornament__cap" />
          <span className="xmas-ornament__ball" />
        </span>
      ))}
    </div>
  );
}
