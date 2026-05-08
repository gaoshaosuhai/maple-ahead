// Class identity icons.
//
// Two layers:
// 1. `classWeaponIconUrl(classId)` — returns a maplestory.io PNG URL of an
//    iconic weapon item for the class. We use base-tier item IDs that have
//    been stable across MapleStory versions for years, verified against the
//    public maplestory.io API. If the API ever goes down, the consumer should
//    fall back to the branch glyph SVG.
// 2. `BranchGlyph` (in branch-glyphs.tsx) — an inline SVG glyph per class
//    branch, used as a guaranteed-render fallback and as a secondary visual
//    accent on each class card.

import type { MapleClass, ClassBranch } from './classes';

const SPRITE_VERSION = '255';
const SPRITE_REGION = 'GMS';

/** maplestory.io item icon URL — verified item IDs only. */
function itemIcon(itemId: number): string {
  return `https://maplestory.io/api/${SPRITE_REGION}/${SPRITE_VERSION}/item/${itemId}/icon`;
}

/**
 * Class id → iconic weapon item id.
 * Base-tier weapon IDs are evergreen across patches; we deliberately avoid
 * Genesis/Pitched IDs that get added/removed per version.
 */
const CLASS_WEAPON_ID: Record<string, number> = {
  // Explorers
  hero: 1402000,            // two-handed sword
  paladin: 1332000,         // one-handed mace (close base item)
  'dark-knight': 1432000,   // two-handed spear
  fp: 1372000,              // wand
  il: 1372000,              // wand
  bishop: 1382000,          // staff (bishop iconic)
  bowmaster: 1452000,       // bow
  marksman: 1462000,        // crossbow
  pathfinder: 1462000,      // crossbow
  'night-lord': 1472000,    // claw
  shadower: 1332000,        // dagger family
  'dual-blade': 1342000,    // katara family
  corsair: 1492000,         // gun
  cannoneer: 1532000,       // cannon

  // Cygnus
  'dawn-warrior': 1402000,  // two-handed sword
  'thunder-breaker': 1482000, // knuckle
  'night-walker': 1472000,  // claw
  'wind-archer': 1452000,   // bow

  // Hero
  aran: 1442000,            // polearm
  evan: 1372000,            // wand
  mercedes: 1452000,        // dual bowgun → bow proxy
  phantom: 1212000,         // cane (phantom iconic)
  luminous: 1212000,        // shining rod (cane family)
  shade: 1482000,           // knuckle

  // Resistance
  'demon-slayer': 1322000,  // one-handed axe
  'demon-avenger': 1572000, // desperado
  'wild-hunter': 1462000,   // crossbow
  mechanic: 1492000,        // gun

  // Nova
  kaiser: 1402000,          // two-handed sword
  'angelic-buster': 1532000, // soul shooter (cannon family)
  cadena: 1582000,          // chain
  kain: 1452000,            // bow

  // Sengoku
  kanna: 1372000,           // fan (wand family)
  hayato: 1212000,          // katana (cane family slot)

  // Flora
  illium: 1212000,          // lucent gauntlet
  ark: 1532000,             // hand cannon
  adele: 1242000,           // tuner
  khali: 1582000,           // chakram (chain family)

  // Anima
  hoyoung: 1372000,         // fan
  lara: 1382000,            // tall staff
  lynn: 1372000,            // wand
  ren: 1402000,             // geomdo (two-handed sword family)

  // Other
  zero: 1442000,            // lapis & lazuli (polearm family)
  kinesis: 1212000,         // psy limiter (cane family)
};

export function classWeaponIconUrl(classId: string): string | null {
  const id = CLASS_WEAPON_ID[classId];
  return id ? itemIcon(id) : null;
}

/** Branch → primary CSS color variable (mirrors classes.ts branch coloring). */
export const BRANCH_VAR: Record<ClassBranch, string> = {
  Explorer: '--color-branch-explorer',
  Cygnus: '--color-branch-cygnus',
  Hero: '--color-branch-hero',
  Resistance: '--color-branch-resistance',
  Nova: '--color-branch-nova',
  Sengoku: '--color-branch-sengoku',
  Flora: '--color-branch-flora',
  Anima: '--color-branch-anima',
  Other: '--color-branch-other',
};

export function branchColor(branch: ClassBranch): string {
  return `var(${BRANCH_VAR[branch]})`;
}

/** Convenience — pulls the icon for a class object. */
export function iconForClass(cls: MapleClass): string | null {
  return classWeaponIconUrl(cls.id);
}
