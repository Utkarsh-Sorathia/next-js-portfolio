'use client';

import { useEffect, useRef } from 'react';
import { useChristmas } from './ChristmasContext';
import ChristmasTree from './ChristmasTree';
import Snowman from './Snowman';

const W = 1600;
const H = 220;

// Small seeded PRNG so the forest is identical on server and client (no hydration mismatch).
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/**
 * Round every number in an SVG path to 2 decimals. The forest is computed separately on
 * the server and in the browser, and Math.sin / float maths can differ in the last few
 * digits between the two, which made the long-decimal paths a hydration mismatch.
 */
const roundPath = (d: string) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 100) / 100));

/** A three-tier pine. Returns the tree path and the snow caps on each tier. */
function pine(x: number, base: number, h: number) {
  const w = h * 0.52;
  const tiers = [
    { top: base - h, bottom: base - h * 0.52, half: w * 0.42 },
    { top: base - h * 0.74, bottom: base - h * 0.26, half: w * 0.62 },
    { top: base - h * 0.5, bottom: base - h * 0.04, half: w * 0.82 },
  ];
  const trunkW = Math.max(2, h * 0.06);
  let tree = `M${x - trunkW / 2} ${base} h${trunkW} v${-h * 0.08} h${-trunkW} Z`;
  let snow = '';
  for (const t of tiers) {
    tree += ` M${x} ${t.top} L${x + t.half} ${t.bottom} L${x - t.half} ${t.bottom} Z`;
    // Snow cap: top ~35% of the tier, with a scalloped lower edge.
    const capY = t.top + (t.bottom - t.top) * 0.36;
    const capHalf = t.half * 0.36;
    snow += ` M${x} ${t.top} L${x + capHalf} ${capY} Q${x + capHalf * 0.5} ${capY - 2} ${x} ${capY + 1.5} Q${x - capHalf * 0.5} ${capY - 2} ${x - capHalf} ${capY} Z`;
  }
  return { tree, snow };
}

function forest(
  seed: number,
  count: number,
  baseFn: (x: number) => number,
  minH: number,
  maxH: number,
  width: number,
  centreGap: boolean,
) {
  const r = rng(seed);
  let tree = '';
  let snow = '';
  const step = width / count;
  for (let i = 0; i < count; i++) {
    const x = i * step + r() * step * 0.9;
    // Desktop: shorter trees in the middle so they frame the content instead of crowding it.
    const centre = Math.abs(x - width / 2) / (width / 2);
    const shrink = centreGap ? 0.55 + 0.45 * Math.min(1, centre * 1.6) : 1;
    const h = (minH + r() * (maxH - minH)) * shrink;
    const p = pine(x, baseFn(x) + 2, h);
    tree += p.tree;
    snow += p.snow;
  }
  return { tree: roundPath(tree), snow: roundPath(snow) };
}

const backHillY = (x: number) => 168 + Math.sin(x / 230) * 10 + Math.sin(x / 97) * 4;
const frontHillY = (x: number) => 196 + Math.sin(x / 180 + 1.3) * 8 + Math.sin(x / 71) * 3;

function hillLine(fn: (x: number) => number, width: number) {
  let d = `M0 ${fn(0).toFixed(1)}`;
  for (let x = 20; x <= width; x += 20) d += ` L${x} ${fn(x).toFixed(1)}`;
  return roundPath(d);
}

const hillPath = (fn: (x: number) => number, width: number) =>
  roundPath(`${hillLine(fn, width)} L${width} ${H} L0 ${H} Z`);

const MOUNTAINS =
  'M0 150 L90 118 L160 132 L250 96 L330 124 L420 104 L520 138 L610 110 L700 128 L790 92 L880 126 L980 108 L1080 134 L1170 100 L1260 122 L1350 98 L1440 128 L1530 112 L1600 124 L1600 220 L0 220 Z';
const MOUNTAIN_SNOW =
  'M250 96 L272 104 L262 108 L250 103 L238 108 L232 103 Z M790 92 L812 100 L801 105 L790 99 L778 104 L770 99 Z M1170 100 L1190 108 L1180 112 L1170 107 L1160 111 L1152 106 Z M1350 98 L1370 106 L1360 110 L1350 105 L1340 109 L1333 104 Z';

function buildScene(width: number, desktop: boolean) {
  return {
    width,
    backHill: hillPath(backHillY, width),
    frontHill: hillPath(frontHillY, width),
    frontEdge: hillLine(frontHillY, width),
    back: forest(7, desktop ? 58 : 26, backHillY, 30, 54, width, desktop),
    front: forest(23, desktop ? 32 : 14, frontHillY, 52, 100, width, desktop),
  };
}

type Scene = ReturnType<typeof buildScene>;

// Desktop: wide scene with a gap in the middle. Mobile: a narrower, full forest so phones
// don't only see the short trees from the middle of the wide scene.
const DESKTOP = buildScene(W, true);

// Where the snowman and the Christmas tree stand on the front hill: either side of the hero text
// on desktop, both clear of the chat button on phones.
const onHill = (x: number, scale: number) => ({ x, y: Number((frontHillY(x) + 1.5).toFixed(1)), scale });
const SNOWMAN_DESKTOP = onHill(520, 1.3);
const SNOWMAN_MOBILE = onHill(175, 1);
const TREE_DESKTOP = onHill(1080, 1.05);
const TREE_MOBILE = onHill(325, 0.95);

/** Event the moon fires to send Santa's sleigh across right away (SantaSleigh listens). */
export const SLEIGH_EVENT = 'xmas:sleigh';

// Twinkling stars in the upper sky. Seeded so server and client render the same.
const STARS = (() => {
  const r = rng(91);
  return Array.from({ length: 46 }, (_, i) => ({
    left: (r() * 100).toFixed(2),
    top: (2 + r() * 58).toFixed(2),
    size: (1 + r() * 1.6).toFixed(2),
    duration: (2.6 + r() * 3.4).toFixed(2),
    delay: (r() * 5).toFixed(2),
    gold: r() < 0.18,
    mobile: i % 2 === 0,
  }));
})();
const MOBILE = buildScene(620, false);

function SceneSvg({ scene, className, children }: { scene: Scene; className: string; children?: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${scene.width} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      focusable="false"
    >
      <g className="xmas-treeline__layer" style={{ '--depth': 4 } as React.CSSProperties}>
        <path d={MOUNTAINS} fill="#0d1520" />
        <path d={MOUNTAIN_SNOW} fill="#c9d6e6" opacity="0.14" />
      </g>
      <g className="xmas-treeline__layer" style={{ '--depth': 8 } as React.CSSProperties}>
        <path d={scene.backHill} fill="#0b1a17" />
        <path d={scene.back.tree} fill="#0d2a1d" />
        <path d={scene.back.snow} fill="#dfe8f2" opacity="0.45" />
      </g>
      <g className="xmas-treeline__layer" style={{ '--depth': 14 } as React.CSSProperties}>
        <path d={scene.frontHill} fill="#101a1f" />
        <path d={scene.front.tree} fill="#0f3a25" />
        <path d={scene.front.snow} fill="#eef3f9" opacity="0.85" />
        {/* Thin layer of snow resting on the front hill */}
        <path d={scene.frontEdge} fill="none" stroke="#e8eef6" strokeOpacity="0.35" strokeWidth="2.5" />
        {children}
      </g>
    </svg>
  );
}

// Small forest for the open mobile menu: taller at the edges, low behind the centred links.
const MENU = {
  hill: hillPath(frontHillY, 620),
  edge: hillLine(frontHillY, 620),
  ...forest(41, 16, frontHillY, 46, 92, 620, true),
};

export function MenuForest() {
  return (
    <svg className="xmas-menu-forest" viewBox={`0 90 620 ${H - 90}`} preserveAspectRatio="xMidYMax slice" focusable="false">
      <path d={MENU.hill} fill="#101a1f" />
      <path d={MENU.tree} fill="#0f3a25" />
      <path d={MENU.snow} fill="#eef3f9" opacity="0.85" />
      <path d={MENU.edge} fill="none" stroke="#e8eef6" strokeOpacity="0.35" strokeWidth="2.5" />
    </svg>
  );
}

/**
 * Snowy winter treeline along the bottom of the hero: distant mountains, a back row of
 * small pines, a front row of larger snow-tipped pines, and a soft moon glow.
 * Layers shift a few pixels with the mouse for depth (desktop, motion allowed).
 */
export default function HeroTreeline() {
  const { decor } = useChristmas();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [decor]);

  if (!decor) return null;

  return (
    <>
    <div className="xmas-stars" aria-hidden="true">
      {STARS.map((s, i) => (
        <span
          key={i}
          className={`xmas-star${s.gold ? ' xmas-star--gold' : ''}${s.mobile ? '' : ' xmas-star--desktop'}`}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
    <button
      type="button"
      className="xmas-moon-hit"
      aria-label="Send Santa's sleigh across the sky"
      title="Psst… click me"
      onClick={() => window.dispatchEvent(new Event(SLEIGH_EVENT))}
    />
    <div className="xmas-moon" aria-hidden="true" />
    <div ref={ref} className="xmas-treeline" aria-hidden="true">
      <SceneSvg scene={DESKTOP} className="xmas-treeline__svg xmas-treeline__svg--desktop">
        <ChristmasTree id="xmas-tree" {...TREE_DESKTOP} />
        <Snowman id="xmas-snowman" {...SNOWMAN_DESKTOP} />
      </SceneSvg>
      <SceneSvg scene={MOBILE} className="xmas-treeline__svg xmas-treeline__svg--mobile">
        <ChristmasTree id="xmas-tree-m" {...TREE_MOBILE} />
        <Snowman id="xmas-snowman-m" {...SNOWMAN_MOBILE} />
      </SceneSvg>
    </div>
    </>
  );
}
