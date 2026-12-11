'use client';

import { useEffect, useRef, useState } from 'react';
import { useChristmas } from './ChristmasContext';

const COLORS = ['red', 'gold', 'green'] as const;

/**
 * A vertical string of tiny twinkling bulbs laid along a timeline line.
 * Absolutely positioned: the caller places it over the line (left/top/bottom/height via
 * className or style). The string measures its own length and places one bulb every
 * `gap` px, so it always runs the full length of the line.
 */
export default function TimelineLights({
  gap = 44,
  className = '',
  style,
}: {
  gap?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { decor } = useChristmas();
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setCount(Math.max(2, Math.round(el.clientHeight / gap)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [gap, decor]);

  if (!decor) return null;

  return (
    <div ref={ref} className={`xmas-tlights ${className}`} style={style} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`xmas-tlights__bulb xmas-lights__bulb--${COLORS[i % COLORS.length]} ${i % 2 ? 'is-right' : 'is-left'}`}
          style={{ animationDelay: `${(i * 0.41) % 2.4}s` }}
        />
      ))}
    </div>
  );
}
