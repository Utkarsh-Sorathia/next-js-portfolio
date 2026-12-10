'use client';

import { useChristmas } from './ChristmasContext';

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
 * Evergreen garland laid along the footer's bottom divider, with a few hanging baubles.
 * The parent must be `position: relative`; the garland sits centred on its top border.
 */
export default function FooterGarland() {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <div className="xmas-garland" aria-hidden="true">
      <svg className="xmas-garland__pine" width="100%" height="20" focusable="false">
        <defs>
          {/* One 60px tile of randomly angled needles in five greens, repeated without stretching. */}
          <pattern id="xmas-garland-pine" width="60" height="20" patternUnits="userSpaceOnUse">
            <rect x="0" y="7.0" width="60" height="6" rx="3" fill="#0f3d22" />
            <g strokeWidth="1.25" strokeLinecap="round">
              <path d="M18.7 8.5 L16.5 6.2" stroke="#14532d" />
              <path d="M21.4 8.1 L17.8 7.9" stroke="#166534" />
              <path d="M24.8 8.9 L21.2 8.0" stroke="#14532d" />
              <path d="M58.6 10.6 L55.4 9.2" stroke="#166534" />
              <path d="M1.2 8.8 L-2.6 7.7" stroke="#166534" />
              <path d="M7.2 8.3 L4.8 13.1" stroke="#14532d" />
              <path d="M4.6 10.3 L6.1 13.0" stroke="#14532d" />
              <path d="M34.1 10.5 L28.5 10.6" stroke="#166534" />
              <path d="M27.8 11.9 L24.9 14.4" stroke="#14532d" />
              <path d="M42.7 8.9 L37.7 7.0" stroke="#166534" />
              <path d="M44.7 9.1 L48.6 8.7" stroke="#166534" />
              <path d="M8.6 9.3 L13.3 7.7" stroke="#14532d" />
              <path d="M46.9 10.3 L50.3 7.8" stroke="#166534" />
              <path d="M36.0 10.4 L29.4 11.7" stroke="#166534" />
              <path d="M28.3 10.7 L34.2 12.5" stroke="#166534" />
              <path d="M16.2 9.5 L14.5 7.1" stroke="#166534" />
              <path d="M20.7 10.5 L16.4 10.6" stroke="#15803d" />
              <path d="M6.3 8.9 L0.9 12.2" stroke="#14532d" />
              <path d="M8.6 9.6 L7.9 12.6" stroke="#16a34a" />
              <path d="M53.3 9.0 L49.0 10.9" stroke="#16a34a" />
              <path d="M59.3 8.5 L61.3 11.4" stroke="#166534" />
              <path d="M-1.2 11.5 L0.7 14.6" stroke="#166534" />
              <path d="M24.8 9.4 L18.1 7.2" stroke="#22c55e" />
              <path d="M58.8 10.7 L58.5 6.7" stroke="#22c55e" />
              <path d="M23.1 9.6 L27.9 12.3" stroke="#14532d" />
              <path d="M10.2 12.1 L6.5 13.2" stroke="#22c55e" />
              <path d="M1.4 7.8 L3.6 10.2" stroke="#15803d" />
              <path d="M37.3 8.1 L38.6 11.7" stroke="#15803d" />
              <path d="M59.1 10.5 L55.2 10.9" stroke="#16a34a" />
              <path d="M61.6 9.9 L57.7 10.1" stroke="#14532d" />
              <path d="M46.0 11.1 L39.8 11.7" stroke="#22c55e" />
              <path d="M-0.5 12.0 L-4.5 11.4" stroke="#22c55e" />
              <path d="M56.5 11.1 L54.7 15.5" stroke="#14532d" />
              <path d="M42.6 8.9 L39.8 11.3" stroke="#166534" />
              <path d="M32.1 11.2 L30.0 14.1" stroke="#166534" />
              <path d="M49.6 11.4 L49.3 8.1" stroke="#22c55e" />
              <path d="M29.5 11.0 L36.2 10.7" stroke="#16a34a" />
              <path d="M14.6 10.8 L19.7 9.8" stroke="#15803d" />
              <path d="M59.1 9.4 L59.9 12.7" stroke="#166534" />
              <path d="M19.6 9.9 L25.5 9.5" stroke="#14532d" />
              <path d="M28.7 10.7 L29.9 7.9" stroke="#14532d" />
              <path d="M56.2 11.2 L56.2 7.2" stroke="#166534" />
              <path d="M25.8 10.6 L32.0 13.4" stroke="#16a34a" />
              <path d="M27.6 11.1 L31.2 12.6" stroke="#166534" />
              <path d="M-0.2 10.4 L-6.2 11.4" stroke="#22c55e" />
              <path d="M50.9 12.1 L48.2 9.0" stroke="#22c55e" />
              <path d="M33.1 7.9 L35.0 3.3" stroke="#14532d" />
              <path d="M31.7 11.9 L25.3 14.0" stroke="#166534" />
              <path d="M-0.2 8.7 L-6.8 8.7" stroke="#15803d" />
              <path d="M14.6 9.6 L19.5 13.6" stroke="#15803d" />
              <path d="M55.5 10.7 L57.7 6.9" stroke="#22c55e" />
              <path d="M6.4 8.5 L-0.6 8.1" stroke="#166534" />
              <path d="M36.9 11.2 L39.3 13.7" stroke="#22c55e" />
              <path d="M44.4 10.2 L41.9 14.0" stroke="#22c55e" />
              <path d="M28.9 11.2 L31.6 9.3" stroke="#166534" />
              <path d="M15.7 11.2 L10.0 11.0" stroke="#14532d" />
              <path d="M26.4 10.5 L20.8 10.3" stroke="#15803d" />
              <path d="M27.0 10.1 L19.8 10.9" stroke="#22c55e" />
              <path d="M54.1 11.9 L53.8 16.2" stroke="#166534" />
              <path d="M51.8 8.4 L55.6 11.1" stroke="#14532d" />
              <path d="M41.0 9.7 L42.0 13.1" stroke="#14532d" />
              <path d="M55.4 8.5 L54.1 4.0" stroke="#166534" />
              <path d="M14.2 8.4 L7.8 9.4" stroke="#14532d" />
              <path d="M23.5 9.9 L30.3 9.6" stroke="#166534" />
              <path d="M43.2 12.2 L38.9 14.4" stroke="#15803d" />
              <path d="M18.4 11.0 L24.1 11.5" stroke="#16a34a" />
              <path d="M43.0 9.5 L38.3 9.1" stroke="#14532d" />
              <path d="M5.2 11.8 L6.2 17.0" stroke="#14532d" />
              <path d="M15.0 8.0 L15.8 4.6" stroke="#166534" />
              <path d="M50.5 11.5 L47.2 6.7" stroke="#16a34a" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="20" fill="url(#xmas-garland-pine)" />
      </svg>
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
  );
}
