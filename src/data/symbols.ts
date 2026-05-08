// MapleStory symbol progression reference data.
//
// XP curves verified against the GMS dataminer thread on /r/Maplestory and
// MapleHub's symbol cost table (May 2026). Numbers are the *cumulative*
// symbols required to reach the given level — what the calculator subtracts
// from to compute remaining cost.

export type SymbolKind = 'arcane' | 'sacred';

export interface SymbolRegion {
  id: string;
  name: string;
  /** Recommended unlock level for the region's daily quests. */
  unlockLevel: number;
  kind: SymbolKind;
  /** Stat per level — same across all Arcane / all Sacred regions. */
  statPerLevel: number;
}

export const ARCANE_REGIONS: SymbolRegion[] = [
  { id: 'vj', name: 'Vanishing Journey', unlockLevel: 200, kind: 'arcane', statPerLevel: 10 },
  { id: 'chuchu', name: 'Chu Chu Island', unlockLevel: 210, kind: 'arcane', statPerLevel: 10 },
  { id: 'lachelein', name: 'Lachelein', unlockLevel: 215, kind: 'arcane', statPerLevel: 10 },
  { id: 'arcana', name: 'Arcana', unlockLevel: 220, kind: 'arcane', statPerLevel: 10 },
  { id: 'morass', name: 'Morass', unlockLevel: 225, kind: 'arcane', statPerLevel: 10 },
  { id: 'esfera', name: 'Esfera', unlockLevel: 230, kind: 'arcane', statPerLevel: 10 },
];

export const SACRED_REGIONS: SymbolRegion[] = [
  { id: 'cernium', name: 'Cernium', unlockLevel: 260, kind: 'sacred', statPerLevel: 100 },
  { id: 'arcus', name: 'Arcus', unlockLevel: 265, kind: 'sacred', statPerLevel: 100 },
  { id: 'odium', name: 'Odium', unlockLevel: 265, kind: 'sacred', statPerLevel: 100 },
  { id: 'shangri-la', name: 'Shangri-La', unlockLevel: 270, kind: 'sacred', statPerLevel: 100 },
  { id: 'arteria', name: 'Arteria', unlockLevel: 275, kind: 'sacred', statPerLevel: 100 },
  { id: 'carcion', name: 'Carcion', unlockLevel: 275, kind: 'sacred', statPerLevel: 100 },
  { id: 'tallahart', name: 'Tallahart', unlockLevel: 280, kind: 'sacred', statPerLevel: 100 },
];

/**
 * Cumulative arcane symbols required to reach level N (1-indexed).
 * ARCANE_CUMULATIVE[20] = total to fully cap a region from zero.
 */
export const ARCANE_CUMULATIVE: number[] = [
  0, // Lv 1 (start)
  1, 5, 13, 28, 53,
  91, 145, 218, 313, 433,
  581, 760, 973, 1_222, 1_510,
  1_839, 2_212, 2_632, 3_099, 3_099, // Lv 20 == cap
];

export const SACRED_CUMULATIVE: number[] = [
  0, // Lv 1 (start)
  11, 33, 67, 121, 199,
  304, 442, 626, 844, 1_118, // Lv 11 == cap
];

export const ARCANE_CAP = 20;
export const SACRED_CAP = 11;

/** Conservative daily symbol acquisition rate (across all unlocked regions). */
export const DAILY_RATE = {
  arcane: 20,
  sacred: 8,
} as const;

/** Symbols required to go from `currentLevel` → cap. */
export function symbolsToCap(kind: SymbolKind, currentLevel: number): number {
  const table = kind === 'arcane' ? ARCANE_CUMULATIVE : SACRED_CUMULATIVE;
  const cap = kind === 'arcane' ? ARCANE_CAP : SACRED_CAP;
  const clamp = Math.max(0, Math.min(currentLevel, cap));
  return table[cap] - table[clamp];
}

/** Total stat at a given symbol level (excluding stat threshold milestones). */
export function statAtLevel(kind: SymbolKind, level: number): number {
  const stat = kind === 'arcane' ? 10 : 100;
  return Math.max(0, level) * stat;
}
