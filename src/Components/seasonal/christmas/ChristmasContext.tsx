'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';
import { CHRISTMAS_CUTOFF, CHRISTMAS_OFF, type ChristmasFlags, type HolidayMoment } from './config';
import './christmas.css';

const ChristmasContext = createContext<ChristmasFlags>(CHRISTMAS_OFF);

/** The holiday moment when the page was rendered on the server (see useHolidayMoment). */
export const RenderedMomentContext = createContext<HolidayMoment>('season');

const noopSubscribe = () => () => {};
// Server render and hydration trust the server's decision; afterwards the browser clock
// also enforces the cutoff, so a page cached before the cutoff still switches off.
const beforeCutoff = () => Date.now() < CHRISTMAS_CUTOFF;
const assumeActive = () => true;

export function ChristmasProvider({
  flags,
  moment,
  children,
}: {
  flags: ChristmasFlags;
  moment: HolidayMoment;
  children: React.ReactNode;
}) {
  const active = useSyncExternalStore(noopSubscribe, beforeCutoff, assumeActive);
  return (
    <ChristmasContext.Provider value={active ? flags : CHRISTMAS_OFF}>
      <RenderedMomentContext.Provider value={moment}>{children}</RenderedMomentContext.Provider>
    </ChristmasContext.Provider>
  );
}

export const useChristmas = () => useContext(ChristmasContext);
