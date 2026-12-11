'use client';

const CANE = 'url(#xmas-cane)';

/**
 * Mobile menu icon drawn as candy canes: three bars when closed, crossed into an X when open.
 * Rendered by Header in place of the normal icons while decorations are on.
 */
export default function CandyMenuIcon({ open }: { open: boolean }) {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="xmas-cane" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="5" height="5" fill="#fff" />
          <rect width="2.6" height="5" fill="#DC3B3B" />
        </pattern>
      </defs>
      {open ? (
        <g fill={CANE}>
          <rect x="1" y="10.2" width="22" height="3.6" rx="1.8" transform="rotate(45 12 12)" />
          <rect x="1" y="10.2" width="22" height="3.6" rx="1.8" transform="rotate(-45 12 12)" />
        </g>
      ) : (
        <g fill={CANE}>
          <rect x="2" y="4" width="20" height="3.6" rx="1.8" />
          <rect x="2" y="10.2" width="20" height="3.6" rx="1.8" />
          <rect x="2" y="16.4" width="20" height="3.6" rx="1.8" />
        </g>
      )}
    </svg>
  );
}
