/**
 * Christmas 2026 — single source of truth for the seasonal effects.
 *
 * Toggles live in MongoDB (`settings` → `{ id: 'global' }`) and are edited from
 * the admin panel. To remove the theme after the season: switch it off in the
 * admin panel, or delete `src/Components/seasonal/christmas/` and the few
 * `<SantaHat />`, `<ChristmasLights />`, `<ChristmasGreeting />` slots.
 */

export interface ChristmasSettings {
  christmasEnabled: boolean;
  snowfallEnabled: boolean;
  santaHatEnabled: boolean;
  christmasLightsEnabled: boolean;
  /** Section-heading holly, snow-capped cards, hero ornaments, background glow. */
  decorationsEnabled: boolean;
}

/** Master switch off by default; individual effects on, so enabling the master shows everything. */
export const CHRISTMAS_DEFAULTS: ChristmasSettings = {
  christmasEnabled: false,
  snowfallEnabled: true,
  santaHatEnabled: true,
  christmasLightsEnabled: true,
  decorationsEnabled: true,
};

export const CHRISTMAS_SETTING_KEYS = Object.keys(CHRISTMAS_DEFAULTS) as (keyof ChristmasSettings)[];

/** Safety net: everything switches itself off at this moment even if the admin toggle is left on. */
export const CHRISTMAS_CUTOFF = Date.parse('2027-01-11T00:00:00+05:30'); // end of 10 Jan, IST

/** From this moment until the cutoff, seasonal wording switches from Christmas to New Year. */
export const NEW_YEAR_START = Date.parse('2027-01-01T00:00:00+05:30'); // start of 1 Jan, IST

const CHRISTMAS_EVE_START = Date.parse('2026-12-24T00:00:00+05:30');
const CHRISTMAS_DAY_START = Date.parse('2026-12-25T00:00:00+05:30');
const CHRISTMAS_DAY_END = Date.parse('2026-12-26T00:00:00+05:30');

/** season: before Christmas Eve. holidays: 26-31 December. newyear: 1 January to the cutoff. */
export const HOLIDAY_MOMENTS = ['season', 'eve', 'day', 'holidays', 'newyear'] as const;
export type HolidayMoment = (typeof HOLIDAY_MOMENTS)[number];

/** Which part of the holidays `now` falls in, so wording can change by itself (IST). */
export function getHolidayMoment(now = Date.now()): HolidayMoment {
  if (now >= NEW_YEAR_START) return 'newyear';
  if (now >= CHRISTMAS_EVE_START && now < CHRISTMAS_DAY_START) return 'eve';
  if (now >= CHRISTMAS_DAY_START && now < CHRISTMAS_DAY_END) return 'day';
  if (now >= CHRISTMAS_DAY_END) return 'holidays';
  return 'season';
}

/** Effective flags the UI consumes (master switch and cutoff already applied). */
export interface ChristmasFlags {
  snow: boolean;
  hat: boolean;
  lights: boolean;
  /** Headings, card snow caps, hero ornaments, glow. */
  decor: boolean;
  /** Greeting + footer sparkle — follows the master switch. */
  greeting: boolean;
}

export const CHRISTMAS_OFF: ChristmasFlags = { snow: false, hat: false, lights: false, decor: false, greeting: false };

export function resolveChristmasFlags(s: ChristmasSettings, now = Date.now()): ChristmasFlags {
  if (!s.christmasEnabled || now >= CHRISTMAS_CUTOFF) return CHRISTMAS_OFF;
  return {
    snow: s.snowfallEnabled,
    hat: s.santaHatEnabled,
    lights: s.christmasLightsEnabled,
    decor: s.decorationsEnabled,
    greeting: true,
  };
}

/** Reads the Christmas fields from a settings document, falling back to defaults per field. */
export function readChristmasSettings(doc: Record<string, unknown> | null | undefined): ChristmasSettings {
  const out = { ...CHRISTMAS_DEFAULTS };
  for (const key of CHRISTMAS_SETTING_KEYS) {
    if (typeof doc?.[key] === 'boolean') out[key] = doc[key] as boolean;
  }
  return out;
}
