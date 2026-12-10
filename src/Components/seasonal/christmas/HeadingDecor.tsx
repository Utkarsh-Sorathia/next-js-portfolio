'use client';

import { useChristmas } from './ChristmasContext';

/**
 * Holly sprig pinned to the top-right of a section heading, plus a short gold
 * shimmer line underneath (optional). Render inside a `.xmas-heading` inline-block wrapper.
 */
export default function HeadingDecor({ line = true }: { line?: boolean }) {
  const { decor } = useChristmas();
  if (!decor) return null;

  return (
    <>
      <svg className="xmas-holly" viewBox="0 0 40 30" aria-hidden="true" focusable="false">
        <path d="M19 17 C12 6 4 7 1 9 C5 11 4 14 7 15 C5 18 7 21 10 20 C11 23 15 22 19 17 Z" fill="#15803D" />
        <path d="M19 17 C11 13 6 12 3 11" stroke="#0B5D2A" strokeWidth="0.9" fill="none" strokeLinecap="round" />
        <path d="M21 17 C28 6 36 7 39 9 C35 11 36 14 33 15 C35 18 33 21 30 20 C29 23 25 22 21 17 Z" fill="#16A34A" />
        <path d="M21 17 C29 13 34 12 37 11" stroke="#0B5D2A" strokeWidth="0.9" fill="none" strokeLinecap="round" />
        <circle cx="17" cy="20" r="3.6" fill="#DC5252" />
        <circle cx="23" cy="20.5" r="3.6" fill="#C94343" />
        <circle cx="20" cy="15.5" r="3.6" fill="#E25E5E" />
        <circle cx="19" cy="14.5" r="1" fill="#fff" opacity="0.6" />
        <circle cx="16" cy="19" r="0.9" fill="#fff" opacity="0.5" />
      </svg>
      {line && <span className="xmas-heading-line" aria-hidden="true" />}
    </>
  );
}
