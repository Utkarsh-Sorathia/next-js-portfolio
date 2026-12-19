const RED = '#dc4a4a';
const GOLD = '#f5c76b';
const GREEN_DARK = '#0f4a2b';
const CREAM = '#f7f4ec';

/** Branch tiers from bottom to top, so each one overlaps the tier below it. */
const TIERS: { d: string; fill: string }[] = [
  { d: 'M0 -84 L53.7 -18 Q40.3 -11 26.8 -15 Q13.4 -8 0 -13 Q-13.4 -8 -26.8 -15 Q-40.3 -11 -53.7 -18 Z', fill: '#145a35' },
  { d: 'M0 -108 L43.9 -48 Q32.9 -42 22 -46 Q11 -39 0 -44 Q-11 -39 -22 -46 Q-32.9 -42 -43.9 -48 Z', fill: '#17663c' },
  { d: 'M0 -128 L32.9 -77 Q24.4 -72 15.9 -75 Q8.5 -69 0 -73 Q-8.5 -69 -15.9 -75 Q-24.4 -72 -32.9 -77 Z', fill: '#1a7243' },
  { d: 'M0 -144 L22 -104 Q15.9 -100 11 -102 Q4.9 -98 0 -101 Q-4.9 -98 -11 -102 Q-15.9 -100 -22 -104 Z', fill: '#1e7f4b' },
];

/** Gold garlands draped across the tiers. */
const GARLANDS = 'M-13.4 -114 Q2.4 -104 15.9 -111 M-23.2 -89 Q2.4 -75 26.8 -85 M-32.9 -62 Q2.4 -45 36.6 -57 M-42.7 -33 Q2.4 -15 46.4 -28';

const BAUBLES: [number, number, number, string][] = [
  [-6, -105, 2.6, RED], [15, -81, 3, GOLD], [-17, -80, 3, '#5b8def'], [2, -68, 3.2, RED],
  [-29, -54, 3.2, GOLD], [24, -50, 3.4, RED], [-5, -42, 3.2, '#5b8def'], [-38, -23, 3.6, RED],
  [12, -27, 3.4, GOLD], [39, -22, 3.4, '#5b8def'], [-15, -21, 3.4, GOLD],
];

/** Fairy lights in three groups that twinkle one after another. */
const LIGHTS: [number, number][][] = [
  [[4, -123], [-18, -97], [21, -70], [-11, -56], [37, -38], [-27, -32]],
  [[-5, -114], [12, -95], [-24, -70], [15, -58], [-35, -42], [27, -22]],
  [[9, -110], [-4, -88], [29, -79], [-17, -64], [10, -38], [-46, -19]],
];
const LIGHT_COLOURS = ['#ffe9a8', '#ff9d9d', '#b9f5cf'];

function Present({ x, width, height, box, ribbon }: { x: number; width: number; height: number; box: string; ribbon: string }) {
  const middle = x + width / 2;
  return (
    <g>
      <rect x={x} y={-height} width={width} height={height} rx="1.2" fill={box} />
      <rect x={middle - 1.4} y={-height} width="2.8" height={height} fill={ribbon} />
      <path
        d={`M${middle} ${-height} q-5.5 -5.5 -6 -1.5 q0.5 2 6 1.5 q5.5 -5.5 6 -1.5 q-0.5 2 -6 1.5 Z`}
        fill={ribbon}
      />
    </g>
  );
}

/**
 * The decorated Christmas tree in the hero treeline: star, garlands, baubles, twinkling lights and
 * presents. An SVG group standing on (x, y), about 163 units tall, so it must be rendered inside an
 * <svg>. `id` must be unique on the page (it names the glow gradient).
 */
export default function ChristmasTree({ id, x, y, scale = 1 }: { id: string; x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* CSS can shrink this group on short phones; the outer one holds its place. */}
      <g className="xmas-tree">
        <defs>
          <radialGradient id={id}>
            <stop offset="0" stopColor="#ffdf94" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ffdf94" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="0" cy="-69" rx="102" ry="98" fill={`url(#${id})`} opacity="0.42" />
        <ellipse cx="0" cy="0" rx="55" ry="4.5" opacity="0.3" />
        <rect x="-6" y="-22" width="12" height="22" fill="#6b4830" />
        <rect x="-6" y="-22" width="4.5" height="22" opacity="0.18" />

        {/* everything above the trunk */}
        <g transform="translate(0 -3)">
          {TIERS.map(({ d, fill }) => (
            <path key={fill} d={d} fill={fill} stroke={GREEN_DARK} strokeWidth="0.8" strokeLinejoin="round" />
          ))}
          {/* shade on the left, so the tree looks round */}
          <path d="M0 -144 L-22 -104 L-13.4 -101 L-32.9 -77 L-20.7 -74 L-43.9 -48 L-29.3 -45 L-53.7 -18 Q-40.3 -11 -26.8 -15 L-14.6 -60 Z" opacity="0.14" />

          <path d={GARLANDS} stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.9" />
          {BAUBLES.map(([cx, cy, r, fill]) => (
            <g key={`${cx} ${cy}`}>
              <circle cx={cx} cy={cy} r={r} fill={fill} />
              <circle cx={cx - r * 0.3} cy={cy - r * 0.35} r={r * 0.28} fill="#fff" opacity="0.75" />
            </g>
          ))}
          {LIGHTS.map((group, i) => (
            <g key={LIGHT_COLOURS[i]} className="xmas-tree__lights" style={{ animationDelay: `${-i * 0.8}s` }} fill={LIGHT_COLOURS[i]}>
              {group.map(([cx, cy]) => (
                <g key={`${cx} ${cy}`}>
                  <circle cx={cx} cy={cy} r="3.4" opacity="0.28" />
                  <circle cx={cx} cy={cy} r="1.4" />
                </g>
              ))}
            </g>
          ))}

          {/* star */}
          <circle className="xmas-tree__glow" cx="0" cy="-149" r="22" fill={`url(#${id})`} />
          <path
            d="M0 -160 L2.9 -152.6 L10.5 -152.2 L4.6 -147.3 L6.6 -139.8 L0 -144 L-6.6 -139.8 L-4.6 -147.3 L-10.5 -152.2 L-2.9 -152.6 Z"
            fill="#ffd772"
            stroke="#e9a93a"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
        </g>

        <Present x={-45} width={19} height={14} box={RED} ribbon={GOLD} />
        <Present x={-23} width={13} height={10} box={CREAM} ribbon={RED} />
        <Present x={17} width={22} height={12} box="#3f63d8" ribbon={CREAM} />
      </g>
    </g>
  );
}
