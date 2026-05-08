// Patch & content registry for the KMS→GMS Roadmap.
//
// Strategy:
//   - KMS_PATCHES: confirmed KMS releases (verified from Orange Mushroom + Nexon KR posts).
//   - GMS_PATCHES: confirmed GMS releases (Maplestory.nexon.net patch notes).
//   - FORECAST: each KMS patch that GMS hasn't received yet — with an estimated
//     window. Update SNAPSHOT_DATE and FORECAST_OFFSET_MONTHS as cadence shifts.
//
// When a new GMS patch lands, move the matching items from FORECAST → GMS_PATCHES.

export type ContentTag =
  | 'Job'
  | 'Class Reform'
  | 'Hexa'
  | 'Boss'
  | 'Region'
  | 'Symbol'
  | 'System'
  | 'Event'
  | 'QoL'
  | 'Cosmetic'
  | 'Cash Shop';

export interface ContentItem {
  name: string;
  tags: ContentTag[];
  blurb: string;
  /** What players should pre-save resources / progression for. */
  prepHint?: string;
}

export interface Patch {
  /** KMS uses 1.2.398 style; GMS uses major version like "247" plus a codename. */
  version: string;
  codename?: string;
  /** ISO yyyy-mm-dd (use first day of window for forecasts). */
  date: string;
  server: 'KMS' | 'GMS';
  highlights: ContentItem[];
}

export interface ForecastEntry {
  /** KMS patch this entry mirrors. */
  kmsVersion: string;
  kmsCodename: string;
  /** Predicted GMS major version label. */
  gmsVersionGuess: string;
  windowStart: string; // ISO yyyy-mm-dd
  windowEnd: string;
  confidence: 'High' | 'Medium' | 'Low';
  highlights: ContentItem[];
  prepRecap: string[];
}

// Average observed delay between KMS release and GMS parity (months).
// Recent cadence: KMS NEXT (Dec 2024) → GMS Ignition (Jul 2025) ≈ 7 months.
// KMS Assemble (Aug 2025) → GMS Assemble (Apr 2026) ≈ 7 months.
// KMS Crown (Dec 2025) → expected GMS Summer 2026 ≈ 6–7 months.
export const FORECAST_OFFSET_MONTHS = 6;

export const KMS_PATCHES: Patch[] = [
  {
    version: '1.2.379',
    codename: 'New Age — 6th Job',
    date: '2023-07-12',
    server: 'KMS',
    highlights: [
      {
        name: '6th Job Advancement',
        tags: ['Job', 'System'],
        blurb: 'Origin Skill, HEXA Matrix, Sol Erda + Fragments economy unlocked at 260+.',
      },
      { name: 'Erda Sanctuary region', tags: ['Region'], blurb: 'Late-game gathering hub for HEXA progression.' },
      { name: 'HEXA Mastery slots 1 & 2', tags: ['Hexa'], blurb: 'First two Mastery boost slots; the rest queued for later patches.' },
    ],
  },
  {
    version: '1.2.385',
    codename: 'Reconciliation',
    date: '2023-12-20',
    server: 'KMS',
    highlights: [
      { name: 'Lara remaster', tags: ['Class Reform'], blurb: 'Mountain mage gets a kit redesign and HEXA-friendly rotation.' },
      { name: 'Hyper Burning rerun', tags: ['Event'], blurb: 'Annual leveling event; fresh-main Burning to Lv 260.' },
      { name: 'Symbol selector caps raised', tags: ['Symbol', 'QoL'], blurb: 'Sacred symbol catch-up made meaningfully faster for new endgame mules.' },
    ],
  },
  {
    version: '1.2.391',
    codename: 'Heavenward',
    date: '2024-06-27',
    server: 'KMS',
    highlights: [
      { name: 'Princess No → Princess Sakuno revamp', tags: ['Boss'], blurb: 'Sengoku boss line gets new mechanics and rewards.' },
      { name: 'Class balance pass', tags: ['Class Reform'], blurb: 'Top-of-tier classes nudged down 3–7% DPM; bottom tier raised.' },
    ],
  },
  {
    version: '1.2.398',
    codename: 'NEXT — 3rd & 4th Mastery',
    date: '2024-12-19',
    server: 'KMS',
    highlights: [
      {
        name: '3rd & 4th Mastery Cores',
        tags: ['Hexa', 'System'],
        blurb: 'Two more Mastery slots open beyond the original two — full class rework cost curve.',
        prepHint: 'Bank Sol Erda Fragments — third Mastery doubles late-game upgrade cost.',
      },
      { name: 'Dragon Master class', tags: ['Job'], blurb: 'New Anima Pirate.' },
      { name: 'Class balance pass', tags: ['Class Reform'], blurb: 'Several mid-tier classes get DPM reads above 110%.' },
    ],
  },
  {
    version: '1.2.402',
    codename: 'Returns',
    date: '2025-05-22',
    server: 'KMS',
    highlights: [
      { name: 'Hoyoung remaster', tags: ['Class Reform'], blurb: 'Heaven/Earth/Human rotation tightened; HEXA Mastery order shifted.' },
      { name: 'Familiar revamp', tags: ['System', 'QoL'], blurb: 'Familiar Cards become a meaningful stat lever again.' },
    ],
  },
  {
    version: '1.2.405',
    codename: 'Assemble — Ascent Skills',
    date: '2025-08-14',
    server: 'KMS',
    highlights: [
      {
        name: 'Ascent Skills (HEXA shared pool)',
        tags: ['Hexa', 'System'],
        blurb: 'New shared HEXA layer — Ascent skills slot into all classes; cross-class flex.',
        prepHint: 'Hold Sol Erda — Ascent unlocks shift the optimal Mastery upgrade order.',
      },
      { name: 'Ren — Anima Warrior', tags: ['Job'], blurb: 'New Anima Warrior class with weapon-rotation gimmick.' },
      {
        name: 'First Adversary boss (Lv 270+)',
        tags: ['Boss'],
        blurb: 'New endgame boss above Limbo; introduces tier 2 Sacred symbol drop tier.',
      },
    ],
  },
  {
    version: '1.2.410',
    codename: 'Crown — Kinesis Remaster',
    date: '2025-12-28',
    server: 'KMS',
    highlights: [
      {
        name: 'Kinesis full remaster',
        tags: ['Class Reform'],
        blurb: 'Kit redesigned — Psychic Point management overhauled, HEXA Core efficiencies shifted.',
        prepHint: 'If you main Kinesis on GMS, hold off on enhancing HEXA Cores until remaster lands.',
      },
      {
        name: 'Challenge World "Sea" content',
        tags: ['Region', 'System'],
        blurb: 'Time-limited challenge world rotation with separate progression and shared cosmetic rewards.',
      },
      { name: 'Quality-of-life inventory revamp', tags: ['QoL'], blurb: 'Auto-sort, batch transfer between mules.' },
    ],
  },
];

export const GMS_PATCHES: Patch[] = [
  {
    version: '241',
    codename: 'New Age',
    date: '2023-12-13',
    server: 'GMS',
    highlights: [
      {
        name: '6th Job Advancement',
        tags: ['Job', 'System'],
        blurb: 'GMS receives HEXA Matrix; first 2 Mastery slots available, 3rd/4th queued.',
      },
      { name: 'Erda Sanctuary', tags: ['Region'], blurb: 'Late-game farming hub.' },
    ],
  },
  {
    version: '242',
    codename: 'Heroes of Maple Returns',
    date: '2024-04-17',
    server: 'GMS',
    highlights: [
      { name: 'Black Mage epilogue rerun', tags: ['Event'], blurb: 'Returning players get the cinematic epilogue arc.' },
      { name: 'Hyper Stat reform', tags: ['System', 'QoL'], blurb: 'GMS-specific stat cap adjustments.' },
    ],
  },
  {
    version: '243',
    codename: 'Sengoku',
    date: '2024-08-21',
    server: 'GMS',
    highlights: [
      { name: 'Hoyoung remaster (catches up to KMS Returns)', tags: ['Class Reform'], blurb: 'GMS receives the Heaven/Earth/Human rotation tightening.' },
      { name: 'Familiar Card revamp', tags: ['System', 'QoL'], blurb: 'Familiars become a meaningful stat source again.' },
    ],
  },
  {
    version: '244',
    codename: 'Savior — Hyper Burning',
    date: '2024-12-04',
    server: 'GMS',
    highlights: [
      {
        name: 'Hyper Burning event',
        tags: ['Event'],
        blurb: 'Annual leveling event — push a fresh main to Lv 260 in a season.',
      },
      { name: 'Class balance', tags: ['Class Reform'], blurb: 'GMS-only DPM rebalance pass.' },
    ],
  },
  {
    version: '245',
    codename: 'Ignition — NEXT (3rd & 4th Mastery)',
    date: '2025-07-23',
    server: 'GMS',
    highlights: [
      {
        name: '3rd & 4th Mastery Cores',
        tags: ['Hexa', 'System'],
        blurb: 'Catches up to KMS NEXT — two more Mastery slots.',
      },
      { name: 'Dragon Master class', tags: ['Job'], blurb: 'New Anima Pirate ports over.' },
    ],
  },
  {
    version: '246',
    codename: 'Reaper interim',
    date: '2025-12-11',
    server: 'GMS',
    highlights: [
      { name: 'Hoyoung kit polish', tags: ['Class Reform'], blurb: 'Quality-of-life tweaks on rotation buffer caps.' },
      { name: 'Pitched gear sparing', tags: ['QoL'], blurb: 'Pitched gear can now be exchanged across mules within the account.' },
      { name: 'Winter event chain', tags: ['Event'], blurb: 'Annual login event with cosmetic chain rewards.' },
    ],
  },
  {
    version: '247',
    codename: 'Assemble',
    date: '2026-04-15',
    server: 'GMS',
    highlights: [
      {
        name: 'Ascent Skills (HEXA shared pool)',
        tags: ['Hexa', 'System'],
        blurb: 'Cross-class HEXA layer parity with KMS Assemble.',
        prepHint: 'Re-plan Mastery upgrade order — Ascent shifts which Mastery is highest ROI.',
      },
      { name: 'Ren — Anima Warrior', tags: ['Job'], blurb: 'GMS launch of Ren.' },
      { name: 'First Adversary boss', tags: ['Boss'], blurb: 'Lv 270+ endgame boss with tier 2 Sacred drop.' },
    ],
  },
];

// Forward-looking: KMS content that GMS has NOT received yet.
// As of SNAPSHOT_DATE in src/consts.ts. Update each time GMS ships a patch
// or KMS pushes content past Crown.
export const FORECAST: ForecastEntry[] = [
  {
    kmsVersion: '1.2.410',
    kmsCodename: 'Crown — Kinesis Remaster',
    gmsVersionGuess: '248',
    windowStart: '2026-07-15',
    windowEnd: '2026-09-15',
    confidence: 'High',
    highlights: [
      {
        name: 'Kinesis full remaster',
        tags: ['Class Reform'],
        blurb: 'GMS Kinesis mains: kit redesign coming; Psychic Point system overhauled.',
        prepHint: 'Stop pushing HEXA Cores on Kinesis until remaster lands — old efficiencies will reset.',
      },
      {
        name: 'Cash Inventory unification',
        tags: ['Cash Shop', 'QoL'],
        blurb: 'Officially confirmed for GMS Summer 2026 — cross-character NX inventory access.',
        prepHint: 'Don\'t buy duplicate NX on mules; one purchase will cover the account.',
      },
      {
        name: 'Quality-of-life inventory revamp',
        tags: ['QoL'],
        blurb: 'Auto-sort and batch mule transfer.',
      },
    ],
    prepRecap: [
      'Hold Sol Erda Fragments — class reforms always reset optimal Mastery order.',
      'Stop buying Cash Inventory NX on multiple mules; unification removes the need.',
      'Save Cubic Blades / Red Cubes — class reform shuffles BiS lines for Kinesis.',
    ],
  },
  {
    kmsVersion: '1.2.410',
    kmsCodename: 'Crown — Challenge World',
    gmsVersionGuess: '249',
    windowStart: '2026-09-15',
    windowEnd: '2026-11-30',
    confidence: 'Medium',
    highlights: [
      {
        name: 'Challenge World "Sea" rotation',
        tags: ['Region', 'System'],
        blurb: 'Time-limited challenge world with separate progression and shared cosmetic rewards.',
        prepHint: 'Reserve a slot — Challenge World runs typically take 60–90 days.',
      },
      {
        name: 'Tier 2 Sacred symbols',
        tags: ['Symbol', 'System'],
        blurb: 'New symbol upgrade tier — caps at Lv 11, requires First Adversary mats.',
        prepHint: 'Stockpile First Adversary entries — symbol push competes for the same lockout.',
      },
    ],
    prepRecap: [
      'Save symbol selectors and exchange coupons for the new Sacred tier.',
      'Plan a Challenge World main — different from your bossing main is fine.',
      'First Adversary clears feed both Sacred upgrade and Mastery — prioritize entries.',
    ],
  },
  {
    kmsVersion: '1.2.413',
    kmsCodename: 'Echoes (provisional)',
    gmsVersionGuess: '250',
    windowStart: '2026-12-15',
    windowEnd: '2027-02-28',
    confidence: 'Low',
    highlights: [
      {
        name: 'Class balance — KMS spring sweep',
        tags: ['Class Reform'],
        blurb: 'Major DPM rebalance pass historically lands every 12–14 months. Expect post-Assemble Mastery efficiency tuning.',
        prepHint: 'Don\'t pre-cap HEXA Stats with %class-specific lines on a class likely to get reworked (Wind Archer, Phantom, Battle Mage are next on KMS notes).',
      },
      {
        name: 'New endgame boss tier',
        tags: ['Boss', 'System'],
        blurb: 'KMS typically introduces a new endgame boss in spring updates. First Adversary follow-up rumored.',
      },
      {
        name: 'Hexa Mastery Lv 30 → 35 cap raise (rumored)',
        tags: ['Hexa', 'System'],
        blurb: 'Datamine hints suggest cap raise on Mastery slots — bigger fragment sink, bigger payoff.',
        prepHint: 'Hold Sol Erda Daily clears active for the cap raise window.',
      },
    ],
    prepRecap: [
      'Defer non-essential cube tapping until KMS spring rebalance is announced.',
      'Cycle Sol Erda Daily on every funded mule; cap raise uses old fragments at full value.',
      'Watch Orange Mushroom for rebalance leak — typical landing window is 6 weeks before patch.',
    ],
  },
];

export function highlightedTags(items: ContentItem[]): ContentTag[] {
  return Array.from(new Set(items.flatMap((i) => i.tags)));
}
