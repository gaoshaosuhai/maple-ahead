// Region registry — Arcane River and Grandis (Sacred) zones.
//
// Each region has its own symbol pool, quest cadence, and recommended farming
// approach. Daily-quest counts and farm-map recommendations are taken from
// active GMS Reboot guides; numbers are conservative.

import type { SymbolKind } from './symbols';

export type RegionContinent = 'Arcane River' | 'Grandis';

export interface Region {
  id: string;
  name: string;
  continent: RegionContinent;
  symbolKind: SymbolKind;
  /** Level required to start the region's daily questline. */
  unlockLevel: number;
  /** Number of daily quests that yield symbols. */
  dailyQuestCount: number;
  /** Symbols per day from completing all dailies (no boss top-ups). */
  symbolsPerDay: number;
  /** Estimated time-on-task to clear all dailies (minutes). */
  dailyTimeMinutes: number;
  /** Short description — 2 sentences, region flavor + main mechanic. */
  blurb: string;
  /** Notable training maps for funded mules / fast EXP. */
  farmMaps: { name: string; note: string }[];
  /** Iconic mobs / sub-bosses for navigation context. */
  notableMobs: string[];
  /** Recommended class roles for fastest dailies. */
  classRecs: string[];
  /** Story / world arc this region kicks off, in one line. */
  storyArc: string;
}

export const REGIONS: Region[] = [
  // --- Arcane River (Lv 200-260) ---
  {
    id: 'vanishing-journey',
    name: 'Vanishing Journey',
    continent: 'Arcane River',
    symbolKind: 'arcane',
    unlockLevel: 200,
    dailyQuestCount: 3,
    symbolsPerDay: 20,
    dailyTimeMinutes: 12,
    blurb:
      'The first Arcane River region — the landing pad for any Lv 200 main. Soul of Erda, Yum Yum Island NPCs, and the introduction to Arcane Power gating.',
    farmMaps: [
      { name: 'Forest of Tenacity 4', note: 'Standard mobbing map; even spawn density.' },
      { name: 'Chasing Erda', note: 'Wider corridors; better for ranged classes.' },
    ],
    notableMobs: ['Erda Spectrum', 'Black Heaven survivors', 'Crash Site mobs'],
    classRecs: ['Mercedes', 'Lara', 'Mechanic', 'Adele'],
    storyArc: 'Awakening of Erda; first contact with the Black Mage echoes.',
  },
  {
    id: 'chu-chu-island',
    name: 'Chu Chu Island',
    continent: 'Arcane River',
    symbolKind: 'arcane',
    unlockLevel: 210,
    dailyQuestCount: 3,
    symbolsPerDay: 20,
    dailyTimeMinutes: 14,
    blurb:
      'The whimsical food-themed island. Cooking-mascot NPCs, food-themed mobs, and a maze-like jungle that hides the Inner Chamber unlock.',
    farmMaps: [
      { name: 'Slurpy Forest Depths', note: 'Top-tier MOB density for fast leveling.' },
      { name: 'Inner Chamber', note: 'Higher-level map; opens after questline.' },
    ],
    notableMobs: ['Curry Powderpuff', 'Spoon-Bearer', 'Veggie Knight'],
    classRecs: ['Lara', 'Mechanic', 'Hoyoung', 'Mercedes'],
    storyArc: 'Belle and Spiegelmann; Inner Chamber dungeon prep.',
  },
  {
    id: 'lachelein',
    name: 'Lachelein',
    continent: 'Arcane River',
    symbolKind: 'arcane',
    unlockLevel: 215,
    dailyQuestCount: 3,
    symbolsPerDay: 20,
    dailyTimeMinutes: 16,
    blurb:
      'The dream city ruled by Lucid. Carnival aesthetic disguising nightmare mechanics; the regional boss queue gates Hard Lucid clears later.',
    farmMaps: [
      { name: 'Town with No Memory', note: 'Wide open; great for mobbing classes.' },
      { name: 'Dreamkeepers Crossway 4', note: 'Higher-density alt map for late-Arcane farming.' },
    ],
    notableMobs: ['Dreamkeeper', 'Nightmare Clown', 'Lucid Echo'],
    classRecs: ['Adele', 'Wild Hunter', 'Pathfinder', 'IL Mage'],
    storyArc: "Lucid's dream realm; pre-Lucid storyline.",
  },
  {
    id: 'arcana',
    name: 'Arcana',
    continent: 'Arcane River',
    symbolKind: 'arcane',
    unlockLevel: 220,
    dailyQuestCount: 3,
    symbolsPerDay: 20,
    dailyTimeMinutes: 14,
    blurb:
      'The lush forest of Arcana — flora, fairies, and the Spirit Tree. Mid-Arcane region; one of the smoother daily quest sets.',
    farmMaps: [
      { name: 'Forest That Awakened', note: 'Iconic mobbing map.' },
      { name: 'Cave of Repose 4', note: 'Alt for vertical-AOE classes.' },
    ],
    notableMobs: ['Spirit Moss', 'Tree Wisp', 'Spirit Wolf'],
    classRecs: ['Adele', 'IL Mage', 'Pathfinder', 'Mercedes'],
    storyArc: "Cadena's introduction; Spirit Tree reawakening.",
  },
  {
    id: 'morass',
    name: 'Morass',
    continent: 'Arcane River',
    symbolKind: 'arcane',
    unlockLevel: 225,
    dailyQuestCount: 3,
    symbolsPerDay: 20,
    dailyTimeMinutes: 18,
    blurb:
      'The forsaken swamp. Slower-paced dailies than other Arcane regions but story-heavy; introduces Damien-related lore.',
    farmMaps: [
      { name: 'Swollen Swamp 3', note: 'Solid mobbing map.' },
      { name: 'The Forgotten Path 2', note: 'Vertical map; better for jump-spam classes.' },
    ],
    notableMobs: ['Faded Reaper', 'Forgotten Soldier', 'Twisted Spectre'],
    classRecs: ['Adele', 'Demon Slayer', 'Aran'],
    storyArc: "Damien's fall; introduction to the Reverence Order.",
  },
  {
    id: 'esfera',
    name: 'Esfera',
    continent: 'Arcane River',
    symbolKind: 'arcane',
    unlockLevel: 230,
    dailyQuestCount: 3,
    symbolsPerDay: 20,
    dailyTimeMinutes: 15,
    blurb:
      'The crystal expanse — the final Arcane River region before Grandis. Aesthetic standout; fast dailies once unlocked.',
    farmMaps: [
      { name: 'Mirror-touched Sea', note: 'Top-tier farming map for Lv 235+ characters.' },
      { name: "Labyrinth of Suffering", note: 'Story-locked; entry into Black Mage tower.' },
    ],
    notableMobs: ['Crystal Beast', 'Mirror Knight', 'Suffering Wraith'],
    classRecs: ['Adele', 'Demon Slayer', 'Bowmaster', 'Pathfinder'],
    storyArc: 'Will arc and the Black Mage approach; gates Easy Will quest.',
  },

  // --- Grandis (Sacred, Lv 260+) ---
  {
    id: 'cernium',
    name: 'Cernium',
    continent: 'Grandis',
    symbolKind: 'sacred',
    unlockLevel: 260,
    dailyQuestCount: 5,
    symbolsPerDay: 8,
    dailyTimeMinutes: 18,
    blurb:
      'The first Grandis region — capital city of the High Flora kingdom. Introduction to Sacred Force, sacred symbols, and Adele/Khali storylines.',
    farmMaps: [
      { name: 'Hall of Honor', note: 'Story-gated farming map; iconic Grandis spawn rate.' },
    ],
    notableMobs: ['High Flora Knight', 'Arteria Scout', 'Kael Soldier'],
    classRecs: ['Adele', 'Khali', 'Kain', 'Lynn'],
    storyArc: 'Truen council; the Tana storyline opens here.',
  },
  {
    id: 'arcus',
    name: 'Arcus',
    continent: 'Grandis',
    symbolKind: 'sacred',
    unlockLevel: 265,
    dailyQuestCount: 5,
    symbolsPerDay: 8,
    dailyTimeMinutes: 16,
    blurb:
      'The arcane research outpost. Smaller scope than Cernium but a critical Sacred symbol stop — dailies unlock fast for any Lv 265+ main.',
    farmMaps: [
      { name: 'Arcus Research Lab', note: 'Wide horizontal map.' },
    ],
    notableMobs: ['Arcus Researcher', 'Bound Specter'],
    classRecs: ['Adele', 'Lynn', 'Hoyoung'],
    storyArc: 'Tana awakening; introduction to the Stigma corruption.',
  },
  {
    id: 'odium',
    name: 'Odium',
    continent: 'Grandis',
    symbolKind: 'sacred',
    unlockLevel: 265,
    dailyQuestCount: 5,
    symbolsPerDay: 8,
    dailyTimeMinutes: 18,
    blurb:
      'The corrupted ruin. Heavy story zone; daily quest layout requires more travel than Cernium/Arcus.',
    farmMaps: [
      { name: 'Hidden Prison', note: 'Long-corridor map; vertical AOE classes shine.' },
    ],
    notableMobs: ['Stigma-touched Knight', 'Odium Specter', 'Defiled Squire'],
    classRecs: ['Demon Slayer', 'Adele', 'Khali'],
    storyArc: 'Stigma corruption arc; pre-Odium-boss content.',
  },
  {
    id: 'shangri-la',
    name: 'Shangri-La',
    continent: 'Grandis',
    symbolKind: 'sacred',
    unlockLevel: 270,
    dailyQuestCount: 5,
    symbolsPerDay: 8,
    dailyTimeMinutes: 14,
    blurb:
      'The mountain sanctuary. Dailies are fast but require completion of Cernium / Arcus / Odium first; gateway to upper Grandis.',
    farmMaps: [
      { name: 'Shangri-La Path', note: 'Mid-density map.' },
    ],
    notableMobs: ['Mountain Spirit', 'Shrine Guardian'],
    classRecs: ['Adele', 'Kain', 'Lynn', 'Pathfinder'],
    storyArc: 'Sky Path arc; portal to Tallahart.',
  },
  {
    id: 'arteria',
    name: 'Arteria',
    continent: 'Grandis',
    symbolKind: 'sacred',
    unlockLevel: 275,
    dailyQuestCount: 6,
    symbolsPerDay: 8,
    dailyTimeMinutes: 18,
    blurb:
      'The blooming highland. Newer Sacred region — dailies pay slightly higher Sacred symbols at the cost of more time-on-task.',
    farmMaps: [
      { name: 'Blossom Plateau', note: 'Open-air mobbing map.' },
    ],
    notableMobs: ['Arteria Knight', 'Blossom Reaver'],
    classRecs: ['Adele', 'Lynn', 'Demon Slayer', 'Kain'],
    storyArc: 'Royal lineage; Arteria-Carcion conflict.',
  },
  {
    id: 'carcion',
    name: 'Carcion',
    continent: 'Grandis',
    symbolKind: 'sacred',
    unlockLevel: 275,
    dailyQuestCount: 6,
    symbolsPerDay: 8,
    dailyTimeMinutes: 18,
    blurb:
      'The dark counterpart to Arteria. Same level requirement, similar pacing; the two regions interlock as a single Sacred ramp.',
    farmMaps: [
      { name: 'Black Citadel', note: 'Verticalish map; suits Demon Slayer and AB.' },
    ],
    notableMobs: ['Carcion Wraith', 'Shadowbound Knight'],
    classRecs: ['Demon Slayer', 'Adele', 'Khali'],
    storyArc: "Carcion regent; tied to Arteria's storyline.",
  },
  {
    id: 'tallahart',
    name: 'Tallahart',
    continent: 'Grandis',
    symbolKind: 'sacred',
    unlockLevel: 280,
    dailyQuestCount: 6,
    symbolsPerDay: 8,
    dailyTimeMinutes: 18,
    blurb:
      'The newest endgame Grandis region. Highest-tier Sacred symbol farm and the bridge to Lv 285+ content; First Adversary boss is gated nearby in KMS Assemble.',
    farmMaps: [
      { name: 'Tallahart Royal Court', note: 'High-density end-game farm map.' },
    ],
    notableMobs: ['Royal Guardian', 'Tallahart Inquisitor'],
    classRecs: ['Adele', 'Demon Slayer', 'Kain', 'Angelic Buster'],
    storyArc: "Royal court arc; First Adversary's introduction.",
  },
];

export const ARCANE_RIVER_REGIONS = REGIONS.filter((r) => r.continent === 'Arcane River');
export const GRANDIS_REGIONS = REGIONS.filter((r) => r.continent === 'Grandis');

export function getRegion(id: string): Region | undefined {
  return REGIONS.find((r) => r.id === id);
}
