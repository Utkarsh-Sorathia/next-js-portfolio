const COAL = '#1c232c';
const HAT = '#1b1f27';
const RED = '#dc4a4a';
const TWIG = { stroke: '#6b4a2e', strokeWidth: 1.7, strokeLinecap: 'round', fill: 'none' } as const;

/**
 * Waving snowman for the hero treeline. Drawn as an SVG group standing on (x, y), so it must be
 * rendered inside an <svg>. `id` must be unique on the page (it names the snow gradient).
 */
export default function Snowman({ id, x, y, scale = 1 }: { id: string; x: number; y: number; scale?: number }) {
  const snow = `url(#${id})`;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={id} cx="0.36" cy="0.32" r="0.78">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#e8eef6" />
          <stop offset="1" stopColor="#aebdd0" />
        </radialGradient>
      </defs>
      <ellipse cx="0" cy="0" rx="17" ry="3.2" fill="#000" opacity="0.28" />

      {/* arms (the right one waves) */}
      <path d="M-8 -35 L-20 -43 M-15.5 -39.8 L-17.5 -46 M-15.5 -39.8 L-22 -39" {...TWIG} />
      <path className="xmas-snowman__arm" d="M8 -35 L19 -46 M15.5 -42.5 L21.5 -42 M15.5 -42.5 L15 -49" {...TWIG} />

      {/* body and buttons */}
      <circle cx="0" cy="-13" r="13.5" fill={snow} />
      <circle cx="0" cy="-33" r="10" fill={snow} />
      <circle cx="0" cy="-49" r="7.6" fill={snow} />
      <g fill={COAL}>
        <circle cx="0" cy="-32.5" r="1.15" />
        <circle cx="0" cy="-27.5" r="1.15" />
        <circle cx="0" cy="-16" r="1.25" />
        <circle cx="0" cy="-10" r="1.25" />
      </g>

      {/* scarf */}
      <path d="M-7.8 -43.6 Q0 -40 7.8 -43.6 L7.6 -40.2 Q0 -36.8 -7.6 -40.2 Z" fill={RED} />
      <path d="M3.5 -40.5 L6.2 -29.5 L9.8 -30.4 L7.3 -40.8 Z" fill="#c43d3d" />
      <path d="M4.6 -36 L8.1 -36.8 M5.4 -32.6 L8.9 -33.4" stroke="#f5c76b" strokeWidth="0.9" />

      {/* face */}
      <g fill={COAL}>
        <circle cx="-2.6" cy="-51" r="1.05" />
        <circle cx="2.6" cy="-51" r="1.05" />
        <circle cx="-2.7" cy="-45" r="0.55" />
        <circle cx="-1" cy="-44.2" r="0.55" />
        <circle cx="1" cy="-44.2" r="0.55" />
        <circle cx="2.7" cy="-45" r="0.55" />
      </g>
      <path d="M0 -48.6 L7 -47.4 L0 -46.5 Z" fill="#f08a24" />

      {/* top hat with a holly leaf */}
      <g transform="rotate(-9 0 -56)">
        <rect x="-8.5" y="-57" width="17" height="2.2" rx="1.1" fill={HAT} />
        <rect x="-5.6" y="-67" width="11.2" height="10.6" rx="1.2" fill={HAT} />
        <rect x="-5.6" y="-59.6" width="11.2" height="2.3" fill={RED} />
        <path d="M2.2 -60.2 q1.8 -2.4 3.6 -0.4 q-1.8 1.4 -3.6 0.4 Z" fill="#2f8a4f" />
        <circle cx="2.4" cy="-59.4" r="1.1" fill="#ff5a5a" />
      </g>
    </g>
  );
}
