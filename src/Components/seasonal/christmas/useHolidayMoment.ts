'use client';

import { useContext, useSyncExternalStore } from 'react';
import { RenderedMomentContext } from './ChristmasContext';
import { getHolidayMoment, HOLIDAY_MOMENTS, type HolidayMoment } from './config';

// Checked once a minute, so a page left open changes over at midnight too.
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
};

const read = (): HolidayMoment => {
  // Development only: preview a date with /?xmas=eve, day, holidays or newyear
  if (process.env.NODE_ENV === 'development') {
    const preview = new URLSearchParams(window.location.search).get('xmas');
    const match = HOLIDAY_MOMENTS.find((moment) => moment === preview);
    if (match) return match;
  }
  return getHolidayMoment();
};

/**
 * Which part of the holidays it is right now (Indian time). The first render uses the moment the
 * server rendered the page with, so hydration matches; the browser clock takes over straight after,
 * which matters because the homepage is static and may have been built days earlier.
 */
export function useHolidayMoment(): HolidayMoment {
  const rendered = useContext(RenderedMomentContext);
  return useSyncExternalStore(subscribe, read, () => rendered);
}
