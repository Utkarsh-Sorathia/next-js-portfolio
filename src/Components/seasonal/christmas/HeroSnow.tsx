'use client';

import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Container, ISourceOptions } from '@tsparticles/engine';
import { useChristmas } from './ChristmasContext';

/**
 * Interactive snowfall for the hero (replaces the hero's CSS snow while mounted).
 * Flakes drift down with a little sideways sway; on desktop the mouse brushes them aside.
 * Not rendered for reduced-motion users or when the Snowfall toggle is off.
 */
function HeroSnowInner() {
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<Container | undefined>(undefined);

  const onLoaded = useCallback(async (container?: Container) => {
    containerRef.current = container;
  }, []);

  // The hero can change size after the snow starts (fonts/images loading, mobile URL bar,
  // rotating the phone). Flakes only fill the area they were created in, so when the size
  // changes noticeably, re-create them across the whole hero instead of leaving them
  // bunched in the old area.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !ready) return;
    let last = { w: el.clientWidth, h: el.clientHeight };
    let timer: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (Math.abs(w - last.w) < 40 && Math.abs(h - last.h) < 80) return;
      last = { w, h };
      clearTimeout(timer);
      timer = setTimeout(() => containerRef.current?.refresh(), 200);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      clearTimeout(timer);
    };
  }, [ready]);

  useEffect(() => {
    setMobile(!window.matchMedia('(pointer: fine)').matches || window.innerWidth < 768);
    let cancelled = false;
    initParticlesEngine(loadSlim).then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      style: { position: 'absolute', inset: '0', width: '100%', height: '100%' },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: mobile ? 70 : 170 },
        color: { value: ['#ffffff', '#eaf2ff', '#dfe9f7'] },
        shape: { type: 'circle' },
        opacity: { value: { min: 0.35, max: 0.9 } },
        size: { value: { min: 1, max: mobile ? 3 : 3.6 } },
        move: {
          enable: true,
          direction: 'bottom',
          // Calm, steady fall (~10–25px/s). Each flake keeps a slightly slanted path.
          // No `drift`: in tsParticles drift is added to the velocity every frame without a
          // cap, so flakes keep accelerating sideways and end up racing across the hero.
          speed: { min: 0.35, max: mobile ? 0.7 : 0.85 },
          angle: { value: 12, offset: 0 },
          straight: true,
          random: false,
          outModes: { default: 'out' },
        },
        links: { enable: false },
      },
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: { enable: !mobile, mode: 'repulse' },
          resize: { enable: true },
        },
        modes: {
          repulse: { distance: 90, duration: 1.2, speed: 0.25, easing: 'ease-out-quad' },
        },
      },
    }),
    [mobile],
  );

  if (!ready) return <span className="xmas-hero-snow" hidden />;

  return (
    <div ref={wrapRef} className="xmas-hero-snow absolute inset-y-0 left-1/2 -translate-x-1/2 w-screen h-full z-0 pointer-events-none" aria-hidden="true">
      <Particles
        id="xmas-hero-snow"
        options={options}
        particlesLoaded={onLoaded}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}

const MemoSnow = memo(HeroSnowInner);

export default function HeroSnow() {
  const { snow } = useChristmas();
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(q.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    q.addEventListener('change', onChange);
    return () => q.removeEventListener('change', onChange);
  }, []);

  if (!snow || reduced) return null;
  return <MemoSnow />;
}
