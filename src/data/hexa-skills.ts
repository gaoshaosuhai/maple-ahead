// HEXA Matrix node database. The planner uses this to recommend an upgrade
// order per class.
//
// Each node has a `pool` — the class id whose Mastery slots it lives in — or
// 'Common' (Common Skills, shared across all classes) or 'Ascent' (Ascent
// Skills, also shared).
//
// `slot` indicates where the node sits in the HEXA Matrix order: Origin first,
// then Mastery 1–4, then Common/Ascent shared.
//
// `priority` is the recommended pick order within the player's HEXA upgrade
// queue: 1 = always upgrade first, 2 = situational, 3 = niche.
//
// Source: KMS HEXA progression guides (Strategywiki, Inven, Orange Mushroom),
// Reddit /r/Maplestory class threads (2026-05).

export type HexaSlot = 'Origin' | 'Mastery 1' | 'Mastery 2' | 'Mastery 3' | 'Mastery 4' | 'Common' | 'Ascent';
export type HexaRole = 'Burst' | 'Sustain' | 'Mobbing' | 'Buff' | 'Defensive';

export interface HexaNode {
  name: string;
  /** Class id key from classes.ts, or 'Common' / 'Ascent' for shared pools. */
  pool: string;
  slot: HexaSlot;
  role: HexaRole;
  effect: string;
  priority: 1 | 2 | 3;
  /** Sol Erda Fragment cost to fully cap the node (Lv 30 Mastery / Lv 20 Origin). */
  fragCostMax: number;
}

const COMMON_NODES: HexaNode[] = [
  {
    name: 'HEXA Stat (main weapon)',
    pool: 'Common',
    slot: 'Common',
    role: 'Buff',
    effect: 'Stacking weapon-specific stat lines — typically %ATT > Boss% > Damage%.',
    priority: 1,
    fragCostMax: 0,
  },
  {
    name: 'Solid HEXA Boost — Generic',
    pool: 'Common',
    slot: 'Common',
    role: 'Buff',
    effect: 'Generic damage amplification on key boost skills. Universal value.',
    priority: 1,
    fragCostMax: 1330,
  },
  {
    name: 'Solid HEXA Boost — Cooldown',
    pool: 'Common',
    slot: 'Common',
    role: 'Sustain',
    effect: 'Reduces cooldown of main mastery skills — enables tighter rotations.',
    priority: 2,
    fragCostMax: 1330,
  },
  {
    name: 'Persistent HEXA Boost',
    pool: 'Common',
    slot: 'Common',
    role: 'Defensive',
    effect: 'Reduces death penalty on HEXA buffs — quality of life for new bossers.',
    priority: 3,
    fragCostMax: 1330,
  },
];

const ASCENT_NODES: HexaNode[] = [
  {
    name: 'Ascent — Damage Pulse',
    pool: 'Ascent',
    slot: 'Ascent',
    role: 'Burst',
    effect: 'Cross-class HEXA — periodic %final damage spike. New since KMS Assemble.',
    priority: 1,
    fragCostMax: 1900,
  },
  {
    name: 'Ascent — Boss Resonance',
    pool: 'Ascent',
    slot: 'Ascent',
    role: 'Burst',
    effect: '+%Boss damage when fighting bosses above your level. Top boss-mule pick.',
    priority: 1,
    fragCostMax: 1900,
  },
  {
    name: 'Ascent — Cooldown Compression',
    pool: 'Ascent',
    slot: 'Ascent',
    role: 'Sustain',
    effect: 'Compresses cooldowns of boost skills — high-skill burst optimization.',
    priority: 2,
    fragCostMax: 1900,
  },
  {
    name: 'Ascent — Sustain Loop',
    pool: 'Ascent',
    slot: 'Ascent',
    role: 'Sustain',
    effect: 'Restores HP per main mastery cast — survivability on long-phase bosses.',
    priority: 3,
    fragCostMax: 1900,
  },
];

/**
 * Per-class node pools.
 *
 * Each class has 1 Origin (the named "ultimate") and 4 Mastery slots (the four
 * boosted active skills). Mastery 1 is always the highest-priority skill —
 * historically the class's main bossing skill. Mastery 2 is the strongest
 * supporting skill. Mastery 3/4 fill out remaining boosts and have lower
 * priority on the upgrade queue.
 *
 * We keep names abstract (Boost A, Boost B) when the class's Mastery roster
 * is large or the optimal pick varies by KMS revision. The point of the
 * planner isn't to memorize every skill — it's to communicate the
 * upgrade-order pattern.
 */
const CLASS_NODES: HexaNode[] = [
  // Hero
  { name: 'Burning Soul Blade', pool: 'hero', slot: 'Origin', role: 'Burst', effect: 'Hero Origin skill — strong sustained burst window.', priority: 1, fragCostMax: 540 },
  { name: 'Raging Blow', pool: 'hero', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill — top priority Mastery upgrade.', priority: 1, fragCostMax: 1330 },
  { name: 'Cry Valhalla', pool: 'hero', slot: 'Mastery 2', role: 'Burst', effect: 'Burst skill — second priority on Hexa upgrade queue.', priority: 1, fragCostMax: 1330 },
  { name: 'Combo Death Fault', pool: 'hero', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3 skill — situational priority.', priority: 2, fragCostMax: 1330 },
  { name: 'Worldreaver', pool: 'hero', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4 — rounds out burst window post-Ascent.', priority: 2, fragCostMax: 1330 },

  // Paladin
  { name: 'Sanctification', pool: 'paladin', slot: 'Origin', role: 'Burst', effect: 'Paladin Origin — element charge synergy.', priority: 1, fragCostMax: 540 },
  { name: 'Blessed Hammer', pool: 'paladin', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill — top priority.', priority: 1, fragCostMax: 1330 },
  { name: 'Divine Charge', pool: 'paladin', slot: 'Mastery 2', role: 'Burst', effect: 'Burst skill — secondary priority.', priority: 1, fragCostMax: 1330 },
  { name: 'Sacrosanctity', pool: 'paladin', slot: 'Mastery 3', role: 'Defensive', effect: 'Mastery 3 — situational defensive enhance.', priority: 2, fragCostMax: 1330 },
  { name: 'Heaven\'s Hammer', pool: 'paladin', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4 — burst rotation closer.', priority: 2, fragCostMax: 1330 },

  // Dark Knight
  { name: 'Gungnir Descent', pool: 'dark-knight', slot: 'Origin', role: 'Burst', effect: 'Dark Knight Origin — Sacrifice burst window.', priority: 1, fragCostMax: 540 },
  { name: 'Gungnir', pool: 'dark-knight', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill — top priority.', priority: 1, fragCostMax: 1330 },
  { name: 'Dark Spear', pool: 'dark-knight', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2 — burst component.', priority: 1, fragCostMax: 1330 },
  { name: 'Dark Impale', pool: 'dark-knight', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3 — situational.', priority: 2, fragCostMax: 1330 },
  { name: 'La Mancha Spear', pool: 'dark-knight', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4 — late upgrade.', priority: 2, fragCostMax: 1330 },

  // Fire/Poison
  { name: 'Spirit of Snow Wolf', pool: 'fp', slot: 'Origin', role: 'Burst', effect: 'F/P Origin — DoT-based burst.', priority: 1, fragCostMax: 540 },
  { name: 'Mist Eruption', pool: 'fp', slot: 'Mastery 1', role: 'Sustain', effect: 'Main DoT-detonation skill — top priority.', priority: 1, fragCostMax: 1330 },
  { name: 'Megiddo Flame', pool: 'fp', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2 burst component.', priority: 1, fragCostMax: 1330 },
  { name: 'DoT Punisher', pool: 'fp', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3 — DoT amplification.', priority: 2, fragCostMax: 1330 },
  { name: 'Poison Chain', pool: 'fp', slot: 'Mastery 4', role: 'Sustain', effect: 'Mastery 4 — sustain.', priority: 2, fragCostMax: 1330 },

  // Ice/Lightning
  { name: 'Spirit of Snow', pool: 'il', slot: 'Origin', role: 'Burst', effect: 'I/L Origin — burst window.', priority: 1, fragCostMax: 540 },
  { name: 'Chain Lightning', pool: 'il', slot: 'Mastery 1', role: 'Mobbing', effect: 'Main mobbing skill — top priority.', priority: 1, fragCostMax: 1330 },
  { name: 'Blizzard', pool: 'il', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2 — boss burst.', priority: 1, fragCostMax: 1330 },
  { name: 'Thunder Storm', pool: 'il', slot: 'Mastery 3', role: 'Mobbing', effect: 'Mastery 3 — mobbing AoE.', priority: 2, fragCostMax: 1330 },
  { name: 'Frozen Orb', pool: 'il', slot: 'Mastery 4', role: 'Sustain', effect: 'Mastery 4 — sustain.', priority: 2, fragCostMax: 1330 },

  // Bishop
  { name: 'Holy Advent', pool: 'bishop', slot: 'Origin', role: 'Buff', effect: 'Bishop Origin — party buff plus damage.', priority: 1, fragCostMax: 540 },
  { name: 'Angel Ray', pool: 'bishop', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill — top priority.', priority: 1, fragCostMax: 1330 },
  { name: 'Genesis', pool: 'bishop', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2 — burst component.', priority: 1, fragCostMax: 1330 },
  { name: 'Holy Symbol', pool: 'bishop', slot: 'Mastery 3', role: 'Buff', effect: 'Mastery 3 — party EXP/drop buff.', priority: 2, fragCostMax: 1330 },
  { name: 'Divine Punishment', pool: 'bishop', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4 — late upgrade.', priority: 2, fragCostMax: 1330 },

  // Bowmaster
  { name: 'Storm Whim', pool: 'bowmaster', slot: 'Origin', role: 'Burst', effect: 'Bowmaster Origin — Hurricane amp.', priority: 1, fragCostMax: 540 },
  { name: 'Hurricane', pool: 'bowmaster', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill — Hurricane is the lifeblood.', priority: 1, fragCostMax: 1330 },
  { name: 'Quiver Cartridge', pool: 'bowmaster', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2 — buff/burst component.', priority: 1, fragCostMax: 1330 },
  { name: 'Arrow Stream', pool: 'bowmaster', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3 — burst window.', priority: 2, fragCostMax: 1330 },
  { name: 'Inhuman Reach', pool: 'bowmaster', slot: 'Mastery 4', role: 'Sustain', effect: 'Mastery 4 — late upgrade.', priority: 2, fragCostMax: 1330 },

  // Marksman
  { name: 'Snipe Mode', pool: 'marksman', slot: 'Origin', role: 'Burst', effect: 'Marksman Origin — snipe window.', priority: 1, fragCostMax: 540 },
  { name: 'Last Man Standing', pool: 'marksman', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill — top priority.', priority: 1, fragCostMax: 1330 },
  { name: 'High Speed Shot', pool: 'marksman', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2 — burst.', priority: 1, fragCostMax: 1330 },
  { name: 'Charged Arrow', pool: 'marksman', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3 — situational.', priority: 2, fragCostMax: 1330 },
  { name: 'Repeating Crossbow Cartridge', pool: 'marksman', slot: 'Mastery 4', role: 'Sustain', effect: 'Mastery 4 — late.', priority: 2, fragCostMax: 1330 },

  // Pathfinder
  { name: 'Cardinal Burst', pool: 'pathfinder', slot: 'Origin', role: 'Burst', effect: 'Pathfinder Origin — relic-charged burst.', priority: 1, fragCostMax: 540 },
  { name: 'Cardinal Force', pool: 'pathfinder', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Triple Impact', pool: 'pathfinder', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Relic Unbound', pool: 'pathfinder', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3 — situational.', priority: 2, fragCostMax: 1330 },
  { name: 'Glaring Lances', pool: 'pathfinder', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4 — late.', priority: 2, fragCostMax: 1330 },

  // Night Lord
  { name: 'Dark Lord\'s Will', pool: 'night-lord', slot: 'Origin', role: 'Burst', effect: 'NL Origin — Mark of Death amp.', priority: 1, fragCostMax: 540 },
  { name: 'Quadruple Throw', pool: 'night-lord', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Throwing Star Barrage', pool: 'night-lord', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Sudden Raid', pool: 'night-lord', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3 — situational.', priority: 2, fragCostMax: 1330 },
  { name: 'Showdown', pool: 'night-lord', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Shadower
  { name: 'Dark Sight Maximum', pool: 'shadower', slot: 'Origin', role: 'Burst', effect: 'Shadower Origin — crit window burst.', priority: 1, fragCostMax: 540 },
  { name: 'Assassinate', pool: 'shadower', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Meso Explosion', pool: 'shadower', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Sudden Raid', pool: 'shadower', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Shadow Veil', pool: 'shadower', slot: 'Mastery 4', role: 'Defensive', effect: 'Mastery 4 — defensive.', priority: 2, fragCostMax: 1330 },

  // Dual Blade
  { name: 'Karma Blade', pool: 'dual-blade', slot: 'Origin', role: 'Burst', effect: 'DB Origin — flicker burst.', priority: 1, fragCostMax: 540 },
  { name: 'Phantom Blow', pool: 'dual-blade', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Final Cut', pool: 'dual-blade', slot: 'Mastery 2', role: 'Buff', effect: 'Mastery 2 — buff.', priority: 1, fragCostMax: 1330 },
  { name: 'Sudden Raid', pool: 'dual-blade', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Asura', pool: 'dual-blade', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Corsair
  { name: 'Death Trigger', pool: 'corsair', slot: 'Origin', role: 'Burst', effect: 'Corsair Origin — captain burst.', priority: 1, fragCostMax: 540 },
  { name: 'Rapid Fire', pool: 'corsair', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Brain Scramble', pool: 'corsair', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Cannon Barrage', pool: 'corsair', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Nautilus Strike', pool: 'corsair', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Cannoneer
  { name: 'Magnum Punch', pool: 'cannoneer', slot: 'Origin', role: 'Burst', effect: 'Cannoneer Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Cannon Bazooka', pool: 'cannoneer', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Anchors Aweigh', pool: 'cannoneer', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Mega Monkey Magic', pool: 'cannoneer', slot: 'Mastery 3', role: 'Buff', effect: 'Mastery 3 — buff.', priority: 2, fragCostMax: 1330 },
  { name: 'Nautilus Assault', pool: 'cannoneer', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Dawn Warrior
  { name: 'Soul Eclipse', pool: 'dawn-warrior', slot: 'Origin', role: 'Burst', effect: 'DW Origin — Equinox burst.', priority: 1, fragCostMax: 540 },
  { name: 'Solunar Slash', pool: 'dawn-warrior', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Cosmic Shower', pool: 'dawn-warrior', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Solar Pierce', pool: 'dawn-warrior', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Astral Blitz', pool: 'dawn-warrior', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Thunder Breaker
  { name: 'Thunder Storm', pool: 'thunder-breaker', slot: 'Origin', role: 'Burst', effect: 'TB Origin — thunder cascade.', priority: 1, fragCostMax: 540 },
  { name: 'Annihilate', pool: 'thunder-breaker', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Gale', pool: 'thunder-breaker', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Lightning Cascade', pool: 'thunder-breaker', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Typhoon', pool: 'thunder-breaker', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Night Walker
  { name: 'Silhouette Mirage', pool: 'night-walker', slot: 'Origin', role: 'Burst', effect: 'NW Origin — bat swarm.', priority: 1, fragCostMax: 540 },
  { name: 'Quintuple Throw', pool: 'night-walker', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Dominion', pool: 'night-walker', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Shadow Bat', pool: 'night-walker', slot: 'Mastery 3', role: 'Sustain', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Shadow Spear', pool: 'night-walker', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Wind Archer
  { name: 'Storm Bringer', pool: 'wind-archer', slot: 'Origin', role: 'Burst', effect: 'WA Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Trifling Wind', pool: 'wind-archer', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Song of Heaven', pool: 'wind-archer', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Gale Barrier', pool: 'wind-archer', slot: 'Mastery 3', role: 'Defensive', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Howling Gale', pool: 'wind-archer', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Aran
  { name: 'Adrenaline Surge', pool: 'aran', slot: 'Origin', role: 'Burst', effect: 'Aran Origin — combo burst.', priority: 1, fragCostMax: 540 },
  { name: 'Final Blow', pool: 'aran', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Beyond Blade', pool: 'aran', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Hunter\'s Targeting', pool: 'aran', slot: 'Mastery 3', role: 'Buff', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Blizzard Tempest', pool: 'aran', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Evan
  { name: 'Elemental Radiance', pool: 'evan', slot: 'Origin', role: 'Burst', effect: 'Evan Origin — Mir cascade.', priority: 1, fragCostMax: 540 },
  { name: 'Imperial Breath', pool: 'evan', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Mir\'s Onslaught', pool: 'evan', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Magic Debris', pool: 'evan', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Spiral of Mana', pool: 'evan', slot: 'Mastery 4', role: 'Sustain', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Mercedes
  { name: 'Spirit Force', pool: 'mercedes', slot: 'Origin', role: 'Burst', effect: 'Mercedes Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Ishtar\'s Ring', pool: 'mercedes', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Wrath of Enrilth', pool: 'mercedes', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Spikes Royale', pool: 'mercedes', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Legendary Spear', pool: 'mercedes', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Phantom
  { name: 'Joker', pool: 'phantom', slot: 'Origin', role: 'Burst', effect: 'Phantom Origin — joker burst.', priority: 1, fragCostMax: 540 },
  { name: 'Carte Finale', pool: 'phantom', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Mille Aiguilles', pool: 'phantom', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Tempest of Cards', pool: 'phantom', slot: 'Mastery 3', role: 'Mobbing', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Final Feint', pool: 'phantom', slot: 'Mastery 4', role: 'Defensive', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Luminous
  { name: 'Liberation Orb', pool: 'luminous', slot: 'Origin', role: 'Burst', effect: 'Luminous Origin — equilibrium burst.', priority: 1, fragCostMax: 540 },
  { name: 'Reflection', pool: 'luminous', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Apocalypse', pool: 'luminous', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Twilight Nova', pool: 'luminous', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Ender', pool: 'luminous', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Shade
  { name: 'True Spirit Bond', pool: 'shade', slot: 'Origin', role: 'Burst', effect: 'Shade Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Spirit Frenzy', pool: 'shade', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Death Mark', pool: 'shade', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Spirit Bond Maximum', pool: 'shade', slot: 'Mastery 3', role: 'Buff', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Bomb Punch', pool: 'shade', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Demon Slayer
  { name: 'Demon Awakening', pool: 'demon-slayer', slot: 'Origin', role: 'Burst', effect: 'DS Origin — Demon Impact maximum.', priority: 1, fragCostMax: 540 },
  { name: 'Demon Impact', pool: 'demon-slayer', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Demon Bane', pool: 'demon-slayer', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Cerberus Chomp', pool: 'demon-slayer', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Nightshade Explosion', pool: 'demon-slayer', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Demon Avenger
  { name: 'Dimensional Sword', pool: 'demon-avenger', slot: 'Origin', role: 'Burst', effect: 'DA Origin — HP burst.', priority: 1, fragCostMax: 540 },
  { name: 'Exceed: Execution', pool: 'demon-avenger', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Bat Swarm', pool: 'demon-avenger', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Diabolic Recoil', pool: 'demon-avenger', slot: 'Mastery 3', role: 'Sustain', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Demonic Frenzy', pool: 'demon-avenger', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Wild Hunter
  { name: 'Primal Fury', pool: 'wild-hunter', slot: 'Origin', role: 'Burst', effect: 'WH Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Wild Arrow Blast', pool: 'wild-hunter', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Jaguar Soul', pool: 'wild-hunter', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Drill Salvo', pool: 'wild-hunter', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Hunting Assistant Unit', pool: 'wild-hunter', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Mechanic
  { name: 'Robot Mastery', pool: 'mechanic', slot: 'Origin', role: 'Burst', effect: 'Mech Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Bots N\' Tots', pool: 'mechanic', slot: 'Mastery 1', role: 'Sustain', effect: 'Main mobbing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Massive Fire', pool: 'mechanic', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Distortion Field', pool: 'mechanic', slot: 'Mastery 3', role: 'Mobbing', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Heavy Salvo', pool: 'mechanic', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Kaiser
  { name: 'Final Trance', pool: 'kaiser', slot: 'Origin', role: 'Burst', effect: 'Kaiser Origin — Final Form burst.', priority: 1, fragCostMax: 540 },
  { name: 'Dragon Slash', pool: 'kaiser', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Tempest Blades', pool: 'kaiser', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Bladefall', pool: 'kaiser', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Nova Triumphant', pool: 'kaiser', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Angelic Buster
  { name: 'Trinity Fusion', pool: 'angelic-buster', slot: 'Origin', role: 'Burst', effect: 'AB Origin — burst window peak.', priority: 1, fragCostMax: 540 },
  { name: 'Trinity', pool: 'angelic-buster', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Soul Seeker', pool: 'angelic-buster', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Pretty Mighty Banisher', pool: 'angelic-buster', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Grand Finale', pool: 'angelic-buster', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Cadena
  { name: 'Apocalypse Cry', pool: 'cadena', slot: 'Origin', role: 'Burst', effect: 'Cadena Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Chain Arts: Thrash', pool: 'cadena', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Chain Arts: Maelstrom', pool: 'cadena', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Bind Disposal', pool: 'cadena', slot: 'Mastery 3', role: 'Sustain', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Phantom Blade', pool: 'cadena', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Kain
  { name: 'Final Strike', pool: 'kain', slot: 'Origin', role: 'Burst', effect: 'Kain Origin — possession peak.', priority: 1, fragCostMax: 540 },
  { name: 'Dragon Burst', pool: 'kain', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Falling Dust', pool: 'kain', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Strike Arrow', pool: 'kain', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Possession', pool: 'kain', slot: 'Mastery 4', role: 'Buff', effect: 'Mastery 4 — stance.', priority: 2, fragCostMax: 1330 },

  // Kanna
  { name: 'Spirit\'s Domain', pool: 'kanna', slot: 'Origin', role: 'Burst', effect: 'Kanna Origin — fox burst.', priority: 1, fragCostMax: 540 },
  { name: 'Vanquisher\'s Charm', pool: 'kanna', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Yaksha Boss', pool: 'kanna', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Kishin Shoukan', pool: 'kanna', slot: 'Mastery 3', role: 'Buff', effect: 'Mastery 3 — Kishin (party utility).', priority: 2, fragCostMax: 1330 },
  { name: 'Demon\'s Lair', pool: 'kanna', slot: 'Mastery 4', role: 'Mobbing', effect: 'Mastery 4 — mobbing.', priority: 2, fragCostMax: 1330 },

  // Hayato
  { name: 'Battoujutsu Stance', pool: 'hayato', slot: 'Origin', role: 'Burst', effect: 'Hayato Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Akatsuki Hitotsu', pool: 'hayato', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Hitokiri Strike', pool: 'hayato', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Falcon Dive', pool: 'hayato', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Sweeping Sword', pool: 'hayato', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Illium
  { name: 'Glorious Wings', pool: 'illium', slot: 'Origin', role: 'Burst', effect: 'Illium Origin — Lift burst.', priority: 1, fragCostMax: 540 },
  { name: 'Crystal Skill', pool: 'illium', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Templar Knight', pool: 'illium', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Crystal Charged Blow', pool: 'illium', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Reaction: Destruction', pool: 'illium', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Ark
  { name: 'Spectre Mode Maximum', pool: 'ark', slot: 'Origin', role: 'Burst', effect: 'Ark Origin — Spectre burst.', priority: 1, fragCostMax: 540 },
  { name: 'Scarlet Charge Drive', pool: 'ark', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Spectre Roar', pool: 'ark', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Mass Spectre Wave', pool: 'ark', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Specter State', pool: 'ark', slot: 'Mastery 4', role: 'Buff', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Adele
  { name: 'Ruler\'s Authority', pool: 'adele', slot: 'Origin', role: 'Burst', effect: 'Adele Origin — sword storm peak.', priority: 1, fragCostMax: 540 },
  { name: 'Aether Forge', pool: 'adele', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill — top priority.', priority: 1, fragCostMax: 1330 },
  { name: 'Magic Dispatch', pool: 'adele', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Hunting Decree', pool: 'adele', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Maestro', pool: 'adele', slot: 'Mastery 4', role: 'Buff', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Khali
  { name: 'Hex of the Sand', pool: 'khali', slot: 'Origin', role: 'Burst', effect: 'Khali Origin — Hex/Void peak.', priority: 1, fragCostMax: 540 },
  { name: 'Void Strike', pool: 'khali', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Hex: Annihilate', pool: 'khali', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Hex: Splinter', pool: 'khali', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Sand Veil', pool: 'khali', slot: 'Mastery 4', role: 'Defensive', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Hoyoung
  { name: 'Jin Sekai\'s Awakening', pool: 'hoyoung', slot: 'Origin', role: 'Burst', effect: 'Hoyoung Origin — talisman peak.', priority: 1, fragCostMax: 540 },
  { name: 'Heaven: Iron Fan', pool: 'hoyoung', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Earth: Yu Turn', pool: 'hoyoung', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Human: Wretched Edge', pool: 'hoyoung', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Scroll: Gourd of Dimensions', pool: 'hoyoung', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Lara
  { name: 'Storm Lord\'s Heart', pool: 'lara', slot: 'Origin', role: 'Burst', effect: 'Lara Origin.', priority: 1, fragCostMax: 540 },
  { name: 'Dragon Vein Eruption', pool: 'lara', slot: 'Mastery 1', role: 'Mobbing', effect: 'Main mobbing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Wind Bore Heaven', pool: 'lara', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Slipstream Skywriting', pool: 'lara', slot: 'Mastery 3', role: 'Mobbing', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Spirit of Mountain', pool: 'lara', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Lynn
  { name: 'Dragon\'s Blessing', pool: 'lynn', slot: 'Origin', role: 'Burst', effect: 'Lynn Origin — adult-form burst.', priority: 1, fragCostMax: 540 },
  { name: 'Lava Burst', pool: 'lynn', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Aurora Storm', pool: 'lynn', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Glaze of Frost', pool: 'lynn', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Soulslip', pool: 'lynn', slot: 'Mastery 4', role: 'Defensive', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Ren — newest class
  { name: 'Three Ways Slash', pool: 'ren', slot: 'Origin', role: 'Burst', effect: 'Ren Origin — three-stance burst peak.', priority: 1, fragCostMax: 540 },
  { name: 'Crescent Strike', pool: 'ren', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill.', priority: 1, fragCostMax: 1330 },
  { name: 'Tornado Slash', pool: 'ren', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 1, fragCostMax: 1330 },
  { name: 'Geomdo Echo', pool: 'ren', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Spirit Cycle', pool: 'ren', slot: 'Mastery 4', role: 'Buff', effect: 'Mastery 4 — stance buff.', priority: 2, fragCostMax: 1330 },

  // Zero
  { name: 'Shadow Flash', pool: 'zero', slot: 'Origin', role: 'Burst', effect: 'Zero Origin — Alpha/Beta combined burst.', priority: 1, fragCostMax: 540 },
  { name: 'Storm Break', pool: 'zero', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill (Alpha).', priority: 1, fragCostMax: 1330 },
  { name: 'Earth Break', pool: 'zero', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2 (Beta).', priority: 1, fragCostMax: 1330 },
  { name: 'Wind Cutter', pool: 'zero', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 2, fragCostMax: 1330 },
  { name: 'Time Distortion', pool: 'zero', slot: 'Mastery 4', role: 'Buff', effect: 'Mastery 4.', priority: 2, fragCostMax: 1330 },

  // Kinesis
  { name: 'Mind Sweeper', pool: 'kinesis', slot: 'Origin', role: 'Burst', effect: 'Kinesis Origin — psychic peak. KMS Crown remaster pending.', priority: 1, fragCostMax: 540 },
  { name: 'Psychic Force', pool: 'kinesis', slot: 'Mastery 1', role: 'Sustain', effect: 'Main bossing skill — Crown remaster will shift order.', priority: 2, fragCostMax: 1330 },
  { name: 'Telekinesis', pool: 'kinesis', slot: 'Mastery 2', role: 'Burst', effect: 'Mastery 2.', priority: 2, fragCostMax: 1330 },
  { name: 'Trainwreck', pool: 'kinesis', slot: 'Mastery 3', role: 'Burst', effect: 'Mastery 3.', priority: 3, fragCostMax: 1330 },
  { name: 'Ultimate - Metal Press', pool: 'kinesis', slot: 'Mastery 4', role: 'Burst', effect: 'Mastery 4.', priority: 3, fragCostMax: 1330 },
];

export const HEXA_NODES: HexaNode[] = [...CLASS_NODES, ...COMMON_NODES, ...ASCENT_NODES];

export function nodesForClass(classId: string, opts: { includeCommon?: boolean; includeAscent?: boolean } = {}) {
  const { includeCommon = true, includeAscent = true } = opts;
  return HEXA_NODES.filter((n) => {
    if (n.pool === classId) return true;
    if (includeCommon && n.pool === 'Common') return true;
    if (includeAscent && n.pool === 'Ascent') return true;
    return false;
  }).sort((a, b) => {
    // Stable order: slot first (Origin → Mastery 1..4 → Common → Ascent), then priority.
    const slotOrder: HexaSlot[] = ['Origin', 'Mastery 1', 'Mastery 2', 'Mastery 3', 'Mastery 4', 'Common', 'Ascent'];
    const slotDelta = slotOrder.indexOf(a.slot) - slotOrder.indexOf(b.slot);
    if (slotDelta !== 0) return slotDelta;
    return a.priority - b.priority;
  });
}

/** Sol Erda Fragment cost reference table. Used in the planner UI. */
export const FRAGMENT_COSTS = {
  origin: { fromTo: 'Lv 1 → 20', cost: 540 },
  mastery: { fromTo: 'Lv 1 → 30', cost: 1330 },
  common: { fromTo: 'Lv 1 → 20', cost: 1330 },
  ascent: { fromTo: 'Lv 1 → 30', cost: 1900 },
} as const;
