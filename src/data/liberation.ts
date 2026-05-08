// Liberation / Genesis weapon progression reference.
//
// The community-accepted trace-damage thresholds in mid-2026 GMS Reboot.
// Each stage gates the next; exact damage amounts are unofficial but stable
// across community guides (Bean Bri, MapleHub, /r/Maplestory weekly threads).

export interface LibStage {
  id: string;
  name: string;
  /** Cumulative trace damage to reach this stage. */
  traceTotal: number;
  /** Black Heart cost (cumulative). */
  blackHeartTotal: number;
  /** What unlocks at this stage. */
  unlocks: string[];
  /** Approximate weeks of daily-quest grinding (assuming ~700k traces/week). */
  weeksFromZero: number;
}

export const LIB_STAGES: LibStage[] = [
  {
    id: 'lib1',
    name: 'Liberation 1 — Trace breach',
    traceTotal: 1_400_000,
    blackHeartTotal: 1,
    unlocks: ['First Genesis weapon stat tier', 'Liberation aura unlocked'],
    weeksFromZero: 2,
  },
  {
    id: 'lib2',
    name: 'Liberation 2 — Trace pierce',
    traceTotal: 3_500_000,
    blackHeartTotal: 3,
    unlocks: ['Second Genesis stat tier', 'Boss damage% scaling'],
    weeksFromZero: 5,
  },
  {
    id: 'lib3',
    name: 'Liberation 3 — Trace shatter',
    traceTotal: 6_200_000,
    blackHeartTotal: 6,
    unlocks: ['Final Genesis stat tier', 'Liberation passive'],
    weeksFromZero: 9,
  },
  {
    id: 'lib4',
    name: 'Liberation 4 — Final clarity',
    traceTotal: 10_000_000,
    blackHeartTotal: 10,
    unlocks: ['Liberation 4 cosmetic effect', 'Account-wide Genesis prestige'],
    weeksFromZero: 14,
  },
];

/** Daily Mesoranger questline trace yield (typical for funded mains). */
export const DAILY_MESORANGER_TRACES = 100_000;

/** Weekly Hard Lomien BH yield. */
export const MONTHLY_BH_DROPS = 1;

/** Approximate weekly trace yield assuming all dailies cleared + weekly bossing. */
export const WEEKLY_TRACE_YIELD = 700_000;
