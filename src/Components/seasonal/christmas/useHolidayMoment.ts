'use client';

import { useSyncExternalStore } from 'react';
import { getHolidayMoment, HOLIDAY_MOMENTS, type HolidayMoment } from './config';

// Checked once a minute, so a page left open changes over at midnight too.
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
};

const read = (): HolidayMoment => {
  // Development only: preview a date with /?xmas=eve, /?xmas=day or /?xmas=newyear
  if (process.env.NODE_ENV === 'development') {
    const preview = new URLSearchParams(window.location.search).get('xmas');
    const match = HOLIDAY_MOMENTS.find((moment) => moment === preview);
    if (match) return match;
  }
  return getHolidayMoment();
};

// The homepage is static and may have been built days ago, so the date is only trusted in the browser.
const readOnServer = (): HolidayMoment => 'season';

/** Which part of the holidays it is right now (Indian time). */
export const useHolidayMoment = () => useSyncExternalStore(subscribe, read, readOnServer);
