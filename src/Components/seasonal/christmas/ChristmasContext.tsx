'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';
import { CHRISTMAS_CUTOFF, CHRISTMAS_OFF, type ChristmasFlags } from './config';
import './christmas.css';

const ChristmasContext = createContext<ChristmasFlags>(CHRISTMAS_OFF);

const noopSubscribe = () => () => {};
// Server render and hydration trust the server's decision; afterwards the browser clock
// also enforces the cutoff, so a page cached before the cutoff still switches off.
const beforeCutoff = () => Date.now() < CHRISTMAS_CUTOFF;
const assumeActive = () => true;

export function ChristmasProvider({ flags, children }: { flags: ChristmasFlags; children: React.ReactNode }) {
  const active = useSyncExternalStore(noopSubscribe, beforeCutoff, assumeActive);
  return (
    <ChristmasContext.Provider value={active ? flags : CHRISTMAS_OFF}>{children}</ChristmasContext.Provider>
  );
}

export const useChristmas = () => useContext(ChristmasContext);
