'use client';

import { KBarResults, useMatches } from 'kbar';
import { ArrowUpRight, CornerDownRight, Sparkles, Wrench } from 'lucide-react';

const sectionIcon = {
  Navigation: CornerDownRight,
  Socials: ArrowUpRight,
  Utilities: Wrench,
} as const;

export default function RenderResults() {
  const { results } = useMatches();

  if (results.length === 0) {
    return <p className="px-5 py-10 text-center text-sm text-muted">Nothing matches that. Try “blog” or “resume”.</p>;
  }

  return (
    <KBarResults
      items={results}
      maxHeight={380}
      onRender={({ item, active }) => {
        if (typeof item === 'string') {
          return (
            <div className="px-5 pb-1.5 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{item}</div>
          );
        }

        const Icon = sectionIcon[item.section as keyof typeof sectionIcon] ?? Sparkles;

        return (
          <div className="px-2">
            <div
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl px-3 py-2.5 transition-colors ${
                active ? 'bg-ink text-canvas' : 'text-ink'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${
                    active ? 'bg-canvas/15' : 'border border-line bg-white/60'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-sm font-semibold">{item.name}</span>
                  {item.subtitle && (
                    <span className={`truncate text-xs ${active ? 'text-canvas/70' : 'text-muted'}`}>{item.subtitle}</span>
                  )}
                </span>
              </div>
              {item.shortcut?.length ? (
                <span className="hidden shrink-0 items-center gap-1 sm:flex">
                  {item.shortcut.map((sc) => (
                    <kbd
                      key={sc}
                      className={`grid h-6 min-w-6 place-items-center rounded-md px-1.5 font-mono text-[10px] uppercase ${
                        active ? 'border border-canvas/25 text-canvas' : 'border border-line bg-white/60 text-muted'
                      }`}
                    >
                      {sc}
                    </kbd>
                  ))}
                </span>
              ) : null}
            </div>
          </div>
        );
      }}
    />
  );
}
