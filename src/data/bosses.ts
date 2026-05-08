// Boss progression registry — the spine of /bossing/.
//
// Order is the canonical Reboot bossing-mule progression in mid-2026: the
// fastest meso-per-minute path from Lv 200 onward. We bin into six tiers so a
// player can see exactly which step their stat floor unlocks next.
//
// Sources: GMS official boss schedule, /r/Maplestory weekly progression
// threads, MapleHub boss tracker, Bean Bri progression videos. Mob icon IDs
// are public maplestory.io endpoints; the ones marked 'no-icon' simply render
// a placeholder.

export type BossTier =
  | 'Beginner'   // Lv 140-200, sub-100m mesos/week per mule
  | 'Mid'        // Lv 200-235, the Lotus/Damien gate
  | 'Endgame'    // Hard Lucid+, the start of pitched gear hunting
  | 'Pitched'    // Will/Darknell drops — pitched gear floor
  | 'Liberation' // Lomien/Black Mage — Genesis weapon path
  | 'KMS-only';  // First Adversary, Kalos, Kaling

export type Difficulty = 'Easy' | 'Normal' | 'Hard' | 'Chaos' | 'Hell' | 'Extreme';

export interface BossEntry {
  id: string;
  name: string;
  difficulty: Difficulty;
  tier: BossTier;
  /** Level requirement to enter. */
  levelReq: number;
  /** Approximate clean stat range (millions of main stat) — coarse guidance. */
  statHint: string;
  /** Weekly meso payout, GMS Reboot boss crystal value (Apr 2026 schedule). */
  mesoPerWeek: number;
  /** Entries — Daily/Weekly/Monthly. */
  cadence: 'Daily' | 'Weekly' | 'Monthly';
  /** Notable drops players actually farm here. */
  drops: string[];
  /** Optional one-line mechanics or progression note. */
  notes?: string;
  /** maplestory.io mob id — best-effort; missing/broken icons fall through to a placeholder. */
  mobIconId?: number;
  /** GMS-availability flag. KMS-only bosses still appear in the table for forecasting. */
  inGms: boolean;
}

const SPRITE_VERSION = '255';
const SPRITE_REGION = 'GMS';

export function bossIconUrl(id?: number): string | null {
  return id ? `https://maplestory.io/api/${SPRITE_REGION}/${SPRITE_VERSION}/mob/${id}/icon` : null;
}

/**
 * Full mob render — animated GIF, ~100×145 px. Much more visually impactful
 * than the 30×30 icon endpoint. Use this on the /bossing/ page where vertical
 * space allows it.
 */
export function bossRenderUrl(id?: number): string | null {
  return id ? `https://maplestory.io/api/${SPRITE_REGION}/${SPRITE_VERSION}/mob/${id}/render/stand` : null;
}

export const BOSSES: BossEntry[] = [
  // Beginner — Lv 140-200
  {
    id: 'easy-zakum',
    name: 'Zakum',
    difficulty: 'Easy',
    tier: 'Beginner',
    levelReq: 50,
    statHint: '< 5k stat',
    mesoPerWeek: 1_180_000,
    cadence: 'Daily',
    drops: ['Helm of Power'],
    notes: 'Daily entry — early gear; not a meso source past Lv 140.',
    mobIconId: 8800202,
    inGms: true,
  },
  {
    id: 'easy-magnus',
    name: 'Magnus',
    difficulty: 'Easy',
    tier: 'Beginner',
    levelReq: 115,
    statHint: '8k–14k stat',
    mesoPerWeek: 5_500_000,
    cadence: 'Daily',
    drops: ['Tyrant Cape (low rate)'],
    mobIconId: 8850000,
    inGms: true,
  },
  {
    id: 'normal-cygnus',
    name: 'Cygnus',
    difficulty: 'Normal',
    tier: 'Beginner',
    levelReq: 165,
    statHint: '12k–18k stat',
    mesoPerWeek: 12_500_000,
    cadence: 'Weekly',
    drops: ['Cygnus Earrings (~1%)'],
    mobIconId: 8850011,
    inGms: true,
  },
  {
    id: 'normal-zakum',
    name: 'Zakum',
    difficulty: 'Normal',
    tier: 'Beginner',
    levelReq: 90,
    statHint: '10k stat',
    mesoPerWeek: 6_700_000,
    cadence: 'Weekly',
    drops: ['Zakum Helmet'],
    mobIconId: 8800202,
    inGms: true,
  },

  // Mid — Lv 200-235
  {
    id: 'cra-vellum',
    name: 'Chaos Vellum',
    difficulty: 'Chaos',
    tier: 'Mid',
    levelReq: 180,
    statHint: '20k–35k stat',
    mesoPerWeek: 30_000_000,
    cadence: 'Weekly',
    drops: ['Fafnir weapons / armor'],
    notes: 'CRA gate — the first true meso-per-min boss. Required for Pitched gear progression.',
    mobIconId: 8230000,
    inGms: true,
  },
  {
    id: 'cra-pierre',
    name: 'Chaos Pierre',
    difficulty: 'Chaos',
    tier: 'Mid',
    levelReq: 180,
    statHint: '20k–35k stat',
    mesoPerWeek: 24_000_000,
    cadence: 'Weekly',
    drops: ['Royal Black Cape', 'Fafnir weapons'],
    mobIconId: 8870100,
    inGms: true,
  },
  {
    id: 'cra-vonbon',
    name: 'Chaos Von Bon',
    difficulty: 'Chaos',
    tier: 'Mid',
    levelReq: 180,
    statHint: '20k–35k stat',
    mesoPerWeek: 24_000_000,
    cadence: 'Weekly',
    drops: ['Royal Von Bon Cape', 'Fafnir weapons'],
    mobIconId: 8800100,
    inGms: true,
  },
  {
    id: 'cra-queen',
    name: 'Chaos Crimson Queen',
    difficulty: 'Chaos',
    tier: 'Mid',
    levelReq: 180,
    statHint: '20k–35k stat',
    mesoPerWeek: 24_000_000,
    cadence: 'Weekly',
    drops: ['Royal Queen Cape', 'Fafnir weapons'],
    mobIconId: 8810100,
    inGms: true,
  },
  {
    id: 'hard-magnus',
    name: 'Magnus',
    difficulty: 'Hard',
    tier: 'Mid',
    levelReq: 155,
    statHint: '40k+ stat',
    mesoPerWeek: 31_500_000,
    cadence: 'Weekly',
    drops: ['Tyrant gloves/cape/shoes/belt'],
    mobIconId: 8850100,
    inGms: true,
  },

  // Endgame — Lv 235-260
  {
    id: 'easy-lotus',
    name: 'Lotus',
    difficulty: 'Easy',
    tier: 'Endgame',
    levelReq: 195,
    statHint: '35k+ stat',
    mesoPerWeek: 28_000_000,
    cadence: 'Weekly',
    drops: ['Mechanator Pendant'],
    mobIconId: 8880140,
    inGms: true,
  },
  {
    id: 'normal-lotus',
    name: 'Lotus',
    difficulty: 'Normal',
    tier: 'Endgame',
    levelReq: 220,
    statHint: '50k+ stat',
    mesoPerWeek: 60_500_000,
    cadence: 'Weekly',
    drops: ['Berserked / Total Control', 'Black Heart shards'],
    mobIconId: 8880140,
    inGms: true,
  },
  {
    id: 'normal-damien',
    name: 'Damien',
    difficulty: 'Normal',
    tier: 'Endgame',
    levelReq: 220,
    statHint: '50k+ stat',
    mesoPerWeek: 56_000_000,
    cadence: 'Weekly',
    drops: ['Magnus Eye / Twilight Mark'],
    mobIconId: 8880141,
    inGms: true,
  },
  {
    id: 'hard-lotus',
    name: 'Lotus',
    difficulty: 'Hard',
    tier: 'Endgame',
    levelReq: 245,
    statHint: '90k+ stat',
    mesoPerWeek: 158_000_000,
    cadence: 'Weekly',
    drops: ['Berserked', 'Total Control', 'Black Heart shards'],
    notes: 'Jump gate — hard mode introduces the Pitched-tier boss group.',
    mobIconId: 8880140,
    inGms: true,
  },
  {
    id: 'hard-damien',
    name: 'Damien',
    difficulty: 'Hard',
    tier: 'Endgame',
    levelReq: 245,
    statHint: '85k+ stat',
    mesoPerWeek: 119_000_000,
    cadence: 'Weekly',
    drops: ['Twilight Mark', 'Magnus Eye'],
    mobIconId: 8880141,
    inGms: true,
  },

  // Pitched — Lv 245-275
  {
    id: 'easy-lucid',
    name: 'Lucid',
    difficulty: 'Easy',
    tier: 'Pitched',
    levelReq: 220,
    statHint: '60k+ stat',
    mesoPerWeek: 32_000_000,
    cadence: 'Weekly',
    drops: ['Lightless Heart'],
    mobIconId: 8880100,
    inGms: true,
  },
  {
    id: 'normal-lucid',
    name: 'Lucid',
    difficulty: 'Normal',
    tier: 'Pitched',
    levelReq: 235,
    statHint: '85k+ stat',
    mesoPerWeek: 64_000_000,
    cadence: 'Weekly',
    drops: ['Lightless Heart', 'Loose Compass'],
    mobIconId: 8880100,
    inGms: true,
  },
  {
    id: 'hard-lucid',
    name: 'Lucid',
    difficulty: 'Hard',
    tier: 'Pitched',
    levelReq: 250,
    statHint: '120k+ stat',
    mesoPerWeek: 174_000_000,
    cadence: 'Weekly',
    drops: ['Lightless Heart (1%)', 'Loose Compass', 'Dreamy Belt'],
    notes: 'First widely-farmed Pitched gate. Hard Lucid → enables the rest.',
    mobIconId: 8880100,
    inGms: true,
  },
  {
    id: 'easy-will',
    name: 'Will',
    difficulty: 'Easy',
    tier: 'Pitched',
    levelReq: 240,
    statHint: '85k+ stat',
    mesoPerWeek: 38_000_000,
    cadence: 'Weekly',
    drops: ['Magic Eyepatch'],
    mobIconId: 8880110,
    inGms: true,
  },
  {
    id: 'easy-verus-hilla',
    name: 'Verus Hilla',
    difficulty: 'Easy',
    tier: 'Pitched',
    levelReq: 245,
    statHint: '120k+ stat',
    mesoPerWeek: 50_000_000,
    cadence: 'Weekly',
    drops: ['Stone of Eternal Life'],
    mobIconId: 8880131,
    inGms: true,
  },
  {
    id: 'normal-will',
    name: 'Will',
    difficulty: 'Normal',
    tier: 'Pitched',
    levelReq: 250,
    statHint: '120k+ stat',
    mesoPerWeek: 76_000_000,
    cadence: 'Weekly',
    drops: ['Cracked Gollux Pendant', 'Magic Eyepatch'],
    mobIconId: 8880110,
    inGms: true,
  },
  {
    id: 'hard-will',
    name: 'Will',
    difficulty: 'Hard',
    tier: 'Pitched',
    levelReq: 260,
    statHint: '150k+ stat',
    mesoPerWeek: 207_000_000,
    cadence: 'Weekly',
    drops: ['Source of Suffering', 'Magic Eyepatch'],
    notes: 'Gates Source of Suffering — top-tier Pitched ring.',
    mobIconId: 8880110,
    inGms: true,
  },
  {
    id: 'normal-verus-hilla',
    name: 'Verus Hilla',
    difficulty: 'Normal',
    tier: 'Pitched',
    levelReq: 255,
    statHint: '160k+ stat',
    mesoPerWeek: 134_000_000,
    cadence: 'Weekly',
    drops: ['Mark of the Soul', 'Stone of Eternal Life'],
    mobIconId: 8880131,
    inGms: true,
  },
  {
    id: 'hard-verus-hilla',
    name: 'Verus Hilla',
    difficulty: 'Hard',
    tier: 'Pitched',
    levelReq: 265,
    statHint: '230k+ stat',
    mesoPerWeek: 281_000_000,
    cadence: 'Weekly',
    drops: ['Mark of the Soul (Pitched)', 'Stone of Eternal Life'],
    notes: 'Pitched Pendant drop — best-in-slot pendant up through Liberation.',
    mobIconId: 8880131,
    inGms: true,
  },
  {
    id: 'easy-darknell',
    name: 'Darknell',
    difficulty: 'Easy',
    tier: 'Pitched',
    levelReq: 250,
    statHint: '140k+ stat',
    mesoPerWeek: 60_000_000,
    cadence: 'Weekly',
    drops: ['Daybreak Pendant'],
    mobIconId: 8880160,
    inGms: true,
  },
  {
    id: 'normal-darknell',
    name: 'Darknell',
    difficulty: 'Normal',
    tier: 'Pitched',
    levelReq: 260,
    statHint: '180k+ stat',
    mesoPerWeek: 158_000_000,
    cadence: 'Weekly',
    drops: ['Daybreak Pendant', 'Commanding Force shards'],
    mobIconId: 8880160,
    inGms: true,
  },
  {
    id: 'hard-darknell',
    name: 'Darknell',
    difficulty: 'Hard',
    tier: 'Pitched',
    levelReq: 270,
    statHint: '260k+ stat',
    mesoPerWeek: 318_000_000,
    cadence: 'Weekly',
    drops: ['Commanding Force Earrings (Pitched)', 'Daybreak Pendant'],
    notes: 'Pitched earring drop — endgame meso/min ceiling for Reboot.',
    mobIconId: 8880160,
    inGms: true,
  },

  // Liberation — Lv 280+
  {
    id: 'easy-black-mage',
    name: 'Black Mage',
    difficulty: 'Easy',
    tier: 'Liberation',
    levelReq: 255,
    statHint: '~200k stat',
    mesoPerWeek: 50_000_000,
    cadence: 'Monthly',
    drops: ['Black Heart progression'],
    notes: 'Liberation quest unlock. Once cleared, Genesis weapon path opens.',
    mobIconId: 8880200,
    inGms: true,
  },
  {
    id: 'hard-lomien',
    name: 'Lomien (Black Mage)',
    difficulty: 'Hard',
    tier: 'Liberation',
    levelReq: 285,
    statHint: '500k+ stat',
    mesoPerWeek: 240_000_000,
    cadence: 'Monthly',
    drops: ['Black Heart (Genesis path)', 'Loomis pendant shards'],
    notes: 'Gates Genesis weapon liberation — the long endgame project.',
    mobIconId: 8880200,
    inGms: true,
  },

  // KMS-only (forecast)
  {
    id: 'kalos-easy',
    name: 'Kalos',
    difficulty: 'Easy',
    tier: 'KMS-only',
    levelReq: 275,
    statHint: '350k+ stat',
    mesoPerWeek: 290_000_000,
    cadence: 'Weekly',
    drops: ['Eternal Flame Ring', 'Genesis-tier mats'],
    notes: 'KMS endgame boss group — already in GMS but worth tracking on the bossing path.',
    inGms: true,
  },
  {
    id: 'kaling-easy',
    name: 'Kaling',
    difficulty: 'Easy',
    tier: 'KMS-only',
    levelReq: 280,
    statHint: '450k+ stat',
    mesoPerWeek: 380_000_000,
    cadence: 'Weekly',
    drops: ['Sage Mask', 'Genesis-tier mats'],
    notes: 'Sister boss to Kalos — newer endgame tier.',
    inGms: true,
  },
  {
    id: 'first-adversary',
    name: 'First Adversary',
    difficulty: 'Hard',
    tier: 'KMS-only',
    levelReq: 295,
    statHint: '~700k stat',
    mesoPerWeek: 500_000_000,
    cadence: 'Weekly',
    drops: ['Tier 2 Sacred Symbol mats'],
    notes: 'KMS Assemble. Ships to GMS in Apr 2026 with Assemble parity.',
    inGms: true,
  },
];

export const BOSS_TIER_ORDER: BossTier[] = [
  'Beginner',
  'Mid',
  'Endgame',
  'Pitched',
  'Liberation',
  'KMS-only',
];

export const BOSS_TIER_META: Record<BossTier, { label: string; sub: string }> = {
  Beginner: {
    label: 'Beginner — Lv 140–200',
    sub: 'Daily and weekly bosses for new mains; small meso, mostly progression locks.',
  },
  Mid: {
    label: 'Mid — Lv 180–235',
    sub: 'CRA gate. The first real meso-per-minute earners; Pitched-progression starts here.',
  },
  Endgame: {
    label: 'Endgame — Lv 220–255',
    sub: 'Hard Lotus / Damien jump gate. The hardest weekly slate before Pitched drops appear.',
  },
  Pitched: {
    label: 'Pitched — Lv 245–280',
    sub: 'Pitched gear hunting. Best meso/min in Reboot — every funded mule lives here.',
  },
  Liberation: {
    label: 'Liberation — Lv 255+',
    sub: 'Black Mage path. Genesis weapon, monthly resets, long-term project content.',
  },
  'KMS-only': {
    label: 'Newest endgame — Lv 275+',
    sub: 'Kalos / Kaling / First Adversary. KMS introduced; First Adversary lands in GMS Assemble (Apr 2026).',
  },
};

export function bossesByTier(): Record<BossTier, BossEntry[]> {
  return BOSSES.reduce(
    (acc, b) => {
      acc[b.tier].push(b);
      return acc;
    },
    {
      Beginner: [],
      Mid: [],
      Endgame: [],
      Pitched: [],
      Liberation: [],
      'KMS-only': [],
    } as Record<BossTier, BossEntry[]>,
  );
}

/** Total weekly meso ceiling — sum of "Hard" + "Chaos" tier bosses (current Reboot meta). */
export function topMesoBossingTotal(): number {
  return BOSSES.filter((b) => b.tier === 'Endgame' || b.tier === 'Pitched')
    .filter((b) => b.difficulty === 'Hard' || b.difficulty === 'Chaos')
    .reduce((sum, b) => sum + b.mesoPerWeek, 0);
}
