// Weekly bossing + symbol checklist source data.
// Tasks are ordered by long-term ROI (power growth per minute), not by raw
// reset cosmetics. The frontend overlays user check state on top of this and
// resets at Wednesday 00:00 UTC for weekly bosses, Sunday 00:00 UTC for the
// other weekly content (we use the more conservative weekly cadence as the
// boss cycle reset key).
//
// Sources: GMS official boss schedule, MapleHub boss list, /r/Maplestory weekly
// progression threads, Bean Bri progression videos (2026-05).

export type Cadence = 'Daily' | 'Weekly' | 'Monthly';
export type RoiTier = 'Hero' | 'Strong' | 'Filler' | 'Optional';

export interface WeeklyTask {
  id: string;
  name: string;
  cadence: Cadence;
  roi: RoiTier;
  estMinutes: number;
  rewards: string[];
  why: string;
  /** When to safely skip; gives the user permission to drop the chore. */
  skipIf?: string;
}

export const WEEKLY_TASKS: WeeklyTask[] = [
  // --- HERO: power-floor moves you can't skip without falling behind. ---
  {
    id: 'cra',
    name: 'Chaos Root Abyss (CRA) clear',
    cadence: 'Weekly',
    roi: 'Hero',
    estMinutes: 12,
    rewards: ['Pitched Boss equips access', 'Crystals (mesos)'],
    why: 'Floor of every endgame setup — Pitched gear progression starts here.',
  },
  {
    id: 'hard-lucid',
    name: 'Hard Lucid',
    cadence: 'Weekly',
    roi: 'Hero',
    estMinutes: 8,
    rewards: ['Boss crystal mesos', 'Loose Compass / Lightless Heart'],
    why: 'Mid-progression power floor — high meso-per-minute, cheap entry.',
  },
  {
    id: 'hard-will',
    name: 'Hard Will',
    cadence: 'Weekly',
    roi: 'Hero',
    estMinutes: 10,
    rewards: ['Cracked Gollux pendant access', 'Crystal mesos'],
    why: 'Pitched-gear progression gate — drop chance for Source of Suffering.',
  },
  {
    id: 'hard-damien',
    name: 'Hard Damien',
    cadence: 'Weekly',
    roi: 'Hero',
    estMinutes: 8,
    rewards: ['Mesos', 'Magnus Dropbox shards'],
    why: 'Reliable weekly meso income for mid-progression mains.',
  },
  {
    id: 'hard-lotus',
    name: 'Hard Lotus',
    cadence: 'Weekly',
    roi: 'Hero',
    estMinutes: 8,
    rewards: ['Mesos', 'Berserked / Total Control shards'],
    why: 'Mid-tier meso income; Pitched gear shards drop here.',
  },
  {
    id: 'hard-verus-hilla',
    name: 'Hard Verus Hilla',
    cadence: 'Weekly',
    roi: 'Hero',
    estMinutes: 12,
    rewards: ['Pitched Mark of the Soul pendant', 'High meso payout'],
    why: 'Highest meso/min for mid-late mains; Pitched pendant drop window.',
  },
  {
    id: 'hard-darknell',
    name: 'Hard Darknell',
    cadence: 'Weekly',
    roi: 'Hero',
    estMinutes: 12,
    rewards: ['Commanding Force earrings', 'High mesos'],
    why: 'Pitched earring drop pool — endgame meso/min ceiling.',
  },
  {
    id: 'hard-lomien-hall',
    name: 'Hard Lomien (Black Mage)',
    cadence: 'Monthly',
    roi: 'Hero',
    estMinutes: 25,
    rewards: ['Genesis weapon progression', 'Black Heart pendant'],
    why: 'Genesis weapon liberation gate — only the most-funded mains.',
    skipIf: 'You\'re below 1.4M legion / pre-Lib weapon.',
  },
  {
    id: 'sacred-symbols',
    name: 'Sacred symbol dailies (Grandis)',
    cadence: 'Daily',
    roi: 'Hero',
    estMinutes: 18,
    rewards: ['Sacred Symbol XP'],
    why: 'Sacred symbol levels are the single biggest stat lever post-260; missing days never recovers.',
  },
  {
    id: 'arcane-symbols',
    name: 'Arcane symbol dailies (Arcane River)',
    cadence: 'Daily',
    roi: 'Hero',
    estMinutes: 12,
    rewards: ['Arcane Symbol XP'],
    why: 'Pre-260 main: fastest stat ramp comes from symbol levels.',
    skipIf: 'All Arcane symbols Lv 20.',
  },

  // --- STRONG: try to hit; skip a couple per week if pressed. ---
  {
    id: 'monster-park',
    name: 'Monster Park (3x daily)',
    cadence: 'Daily',
    roi: 'Strong',
    estMinutes: 12,
    rewards: ['XP', 'EXP coupons', 'Spell Trace mats'],
    why: 'Daily XP cap — small but non-recoverable if skipped.',
  },
  {
    id: 'ursus',
    name: 'Ursus (party for x2 mesos)',
    cadence: 'Daily',
    roi: 'Strong',
    estMinutes: 10,
    rewards: ['Mesos (2x in party window)'],
    why: 'Reliable meso drip; the party multiplier is meaningful at low gear.',
  },
  {
    id: 'maple-tour',
    name: 'Maple Tour (3x daily)',
    cadence: 'Daily',
    roi: 'Strong',
    estMinutes: 8,
    rewards: ['XP', 'Mesos'],
    why: 'Reboot-relevant XP/mesos source even at high level.',
  },
  {
    id: 'commerci-voyage',
    name: 'Commerci Voyage',
    cadence: 'Daily',
    roi: 'Strong',
    estMinutes: 10,
    rewards: ['Sweetwater equip mats'],
    why: 'Commerci gear is still relevant for low-funded alts and progression chars.',
    skipIf: 'You\'re past CRA with full Arcane Umbra.',
  },
  {
    id: 'easy-cygnus',
    name: 'Easy Cygnus (mule prep)',
    cadence: 'Weekly',
    roi: 'Strong',
    estMinutes: 5,
    rewards: ['Easy mesos', 'Boss crystal'],
    why: 'Free mesos for low-gear bossing mules; tiny time investment.',
    skipIf: 'No bossing mules under 16k stat.',
  },
  {
    id: 'normal-magnus',
    name: 'Normal Magnus',
    cadence: 'Weekly',
    roi: 'Strong',
    estMinutes: 4,
    rewards: ['Easy mesos', 'Tyrant shards'],
    why: 'Cheap weekly meso income; quick clear for any class with above-22k stat.',
    skipIf: 'You skip all mid-tier weeklies for time.',
  },

  // --- FILLER: nice to have. ---
  {
    id: 'dojo',
    name: 'Mu Lung Dojo (daily)',
    cadence: 'Daily',
    roi: 'Filler',
    estMinutes: 5,
    rewards: ['Belt enchant scrolls', 'Mesos'],
    why: 'Belt scroll drip; small reward but consistent.',
  },
  {
    id: 'sunday-maple',
    name: 'Sunday Maple (claim NX/event drops)',
    cadence: 'Weekly',
    roi: 'Filler',
    estMinutes: 3,
    rewards: ['Bonus event drops', 'Cube discounts on Sundays'],
    why: 'Event currency claim window; cube discounts worth catching.',
  },
  {
    id: 'legion-spawn',
    name: 'Legion expand & set up daily reward',
    cadence: 'Weekly',
    roi: 'Filler',
    estMinutes: 5,
    rewards: ['Legion coins', 'Standing stat'],
    why: 'Long-tail account power; coin payout compounds.',
  },
  {
    id: 'pollo-fritto',
    name: 'Pollo / Fritto (3x daily)',
    cadence: 'Daily',
    roi: 'Filler',
    estMinutes: 8,
    rewards: ['EXP boost', 'Mesos'],
    why: 'Quick XP burst; supplements other XP sources.',
  },

  // --- OPTIONAL: event-gated or playstyle-gated. ---
  {
    id: 'event-login',
    name: 'Active event login + dailies',
    cadence: 'Daily',
    roi: 'Optional',
    estMinutes: 5,
    rewards: ['Event currency', 'Cosmetics'],
    why: 'Skip-only-if-the-event-is-bad; major events (Hyper Burning) reward this hard.',
  },
  {
    id: 'cube-burning',
    name: 'Cube weekly limit (if affordable)',
    cadence: 'Weekly',
    roi: 'Optional',
    estMinutes: 15,
    rewards: ['Potential lines'],
    why: 'Burning cubes is the highest-variance lever; only spend when caps refresh.',
    skipIf: 'You\'re saving for an enhance window or short on mesos.',
  },
  {
    id: 'sf-window',
    name: 'Star Force tap (5/10/15 successes only)',
    cadence: 'Weekly',
    roi: 'Optional',
    estMinutes: 10,
    rewards: ['Star count'],
    why: 'Star Force is the dominant meso sink — only tap with reset events or surplus.',
    skipIf: 'No Sunday SF event and you\'re below your meso reserve floor.',
  },
];

export const ROI_ORDER: RoiTier[] = ['Hero', 'Strong', 'Filler', 'Optional'];

export function totalMinutes(tasks: WeeklyTask[]): number {
  return tasks.reduce((sum, t) => sum + t.estMinutes, 0);
}
