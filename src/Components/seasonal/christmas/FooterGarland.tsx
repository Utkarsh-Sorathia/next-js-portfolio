'use client';

import { useChristmas } from './ChristmasContext';
import FooterSanta from './FooterSanta';
import PineStrip from './PineStrip';

/** Where small baubles hang along the garland, as % of its width. */
const BAUBLES: { at: string; color: 'red' | 'gold' | 'green'; len: number; size: number }[] = [
  { at: '6%', color: 'red', len: 4, size: 11 },
  { at: '19%', color: 'gold', len: 9, size: 9 },
  { at: '32%', color: 'green', len: 4, size: 12 },
  { at: '68%', color: 'gold', len: 8, size: 10 },
  { at: '81%', color: 'red', len: 4, size: 12 },
  { at: '94%', color: 'green', len: 8, size: 9 },
];

/**
 * Evergreen garland laid along the footer's bottom divider, with a few hanging baubles and
 * Santa peeking over it.
 * The parent must be `position: relative`; the garland sits centred on its top border.
 */
export default function FooterGarland() {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <>
    {/* Before the garland, so the pine needles cover the bottom edge of his coat. */}
    <FooterSanta />
    <div className="xmas-garland" aria-hidden="true">
      <PineStrip id="xmas-garland-pine" />
      {BAUBLES.map((b, i) => (
        <span
          key={i}
          className={`xmas-ornament xmas-ornament--${b.color} xmas-garland__bauble`}
          style={{ left: b.at, '--len': `${b.len}px`, '--size': `${b.size}px`, animationDelay: `${-i * 0.9}s` } as React.CSSProperties}
        >
          <span className="xmas-ornament__string" />
          <span className="xmas-ornament__cap" />
          <span className="xmas-ornament__ball" />
        </span>
      ))}
    </div>
    </>
  );
}
