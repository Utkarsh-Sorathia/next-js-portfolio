'use client';

import { useChristmas } from './ChristmasContext';
import { SleighArt } from './SantaSleigh';

// A ring of flakes thrown outwards from a point; fixed values, no randomness at render.
const FLAKES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const reach = 70 + ((i * 37) % 80);
  return {
    x: Math.round(Math.cos(angle) * reach * 1.4),
    y: Math.round(Math.sin(angle) * reach * 0.8),
    size: 3 + (i % 4),
    delay: (i % 5) * 0.06,
    gold: i % 6 === 0,
  };
});

/** Flakes thrown out from a point; position `.xmas-sent__burst` over the centre. */
export function SnowBurst({ delay = 0.8 }: { delay?: number }) {
  return (
    <div className="xmas-sent__burst">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={`xmas-sent__flake${f.gold ? ' xmas-sent__flake--gold' : ''}`}
          style={
            {
              '--x': `${f.x}px`,
              '--y': `${f.y}px`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              animationDelay: `${(delay + f.delay).toFixed(2)}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/**
 * One-off celebration after the contact form is sent: a burst of snow and Santa's sleigh
 * carrying the message across the card. The card must be `relative overflow-hidden`.
 */
export default function SentCelebration() {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <div className="xmas-sent" aria-hidden="true">
      <SnowBurst />
      {/* The track is as wide as the card, so moving it by 100% crosses the card exactly. */}
      <div className="xmas-sent__track">
        <div className="xmas-sent__sleigh">
          <SleighArt />
        </div>
      </div>
    </div>
  );
}
