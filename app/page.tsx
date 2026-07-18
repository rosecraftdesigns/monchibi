"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";

type ElementId = "flame" | "tide" | "grove" | "gale" | "spark";
type UpgradeId = "power" | "speed" | "heart";
type TimerMode = "focus" | "short-break" | "long-break";

type CreatureDefinition = {
  id: string;
  name: string;
  evolution: string;
  element: ElementId;
  image: string;
  evolvedImage: string;
  personality: string;
  gift: string;
  color: string;
  softColor: string;
  elements?: [ElementId, ElementId];
  fusion?: boolean;
};

type CreatureProgress = {
  level: number;
  xp: number;
  stage: number;
  evolved: boolean;
  power: number;
  speed: number;
  heart: number;
};

type EvolutionForm = { name: string; image: string };
type EvolutionEvent = { id: string; stage: number };

type GameState = {
  version: number;
  started: boolean;
  activeTeam: string[];
  owned: string[];
  creatures: Record<string, CreatureProgress>;
  sunseeds: number;
  trainerXp: number;
  wins: number;
  battle: number;
  enemyId: string;
  enemyHp: number;
  enemyMaxHp: number;
  cheersThisBattle: number;
  upgradesBought: number;
  lastEvent: string;
  sessionStartedAt: number;
  lastSavedAt: number;
  fusionParents: Record<string, [string, string]>;
};

type FocusTimerState = {
  version: number;
  mode: TimerMode;
  durationSeconds: number;
  remainingSeconds: number;
  running: boolean;
  endsAt: number | null;
  completedFocuses: number;
  intention: string;
};

export const CREATURES: CreatureDefinition[] = [
  {
    id: "cindlet",
    name: "Cindlet",
    evolution: "Bravember",
    element: "flame",
    image: "/creatures/cindlet.png",
    evolvedImage: "/creatures/bravember.png",
    personality: "Bold, warm, and first to help.",
    gift: "Strong against Grove",
    color: "#dc654f",
    softColor: "#fde3d5",
  },
  {
    id: "ripplet",
    name: "Ripplet",
    evolution: "Aqualume",
    element: "tide",
    image: "/creatures/ripplet.png",
    evolvedImage: "/creatures/aqualume.png",
    personality: "Patient, playful, and hard to rattle.",
    gift: "Strong against Spark",
    color: "#4b8fa9",
    softColor: "#dceff3",
  },
  {
    id: "spriggle",
    name: "Spriggle",
    evolution: "Verdantler",
    element: "grove",
    image: "/creatures/spriggle.png",
    evolvedImage: "/creatures/verdantler.png",
    personality: "Gentle, curious, and quietly brave.",
    gift: "Strong against Tide",
    color: "#6f9148",
    softColor: "#e5edcf",
  },
  {
    id: "zephyroo",
    name: "Zephyroo",
    evolution: "Galeglider",
    element: "gale",
    image: "/creatures/zephyroo.png",
    evolvedImage: "/creatures/galeglider.png",
    personality: "Cheerful, restless, and full of ideas.",
    gift: "Strong against Flame",
    color: "#6aaab8",
    softColor: "#e4f3ee",
  },
  {
    id: "glimbolt",
    name: "Glimbolt",
    evolution: "Voltara",
    element: "spark",
    image: "/creatures/glimbolt.png",
    evolvedImage: "/creatures/voltara.png",
    personality: "Eager, clever, and a little mischievous.",
    gift: "Strong against Gale",
    color: "#c78d25",
    softColor: "#fbefbf",
  },
  {
    id: "solpup",
    name: "Solpup",
    evolution: "Sunmane",
    element: "flame",
    image: "/creatures/solpup.png",
    evolvedImage: "/creatures/sunmane.png",
    personality: "Sunny, loyal, and quietly fearless.",
    gift: "Strong against Grove",
    color: "#d95e43",
    softColor: "#fde2cb",
  },
  {
    id: "flickaroo",
    name: "Flickaroo",
    evolution: "Hearthopper",
    element: "flame",
    image: "/creatures/flickaroo.png",
    evolvedImage: "/creatures/hearthopper.png",
    personality: "Bouncy, curious, and always encouraging.",
    gift: "Strong against Grove",
    color: "#c96d38",
    softColor: "#fae4ce",
  },
  {
    id: "dewfin",
    name: "Dewfin",
    evolution: "Mooncurrent",
    element: "tide",
    image: "/creatures/dewfin.png",
    evolvedImage: "/creatures/mooncurrent.png",
    personality: "Dreamy, steady, and deeply observant.",
    gift: "Strong against Spark",
    color: "#3d94a7",
    softColor: "#d9f0ee",
  },
  {
    id: "puddlepip",
    name: "Puddlepip",
    evolution: "Rainripple",
    element: "tide",
    image: "/creatures/puddlepip.png",
    evolvedImage: "/creatures/rainripple.png",
    personality: "Cheery, splashy, and impossible to discourage.",
    gift: "Strong against Spark",
    color: "#3b9bad",
    softColor: "#d8f1e8",
  },
  {
    id: "acornib",
    name: "Acornib",
    evolution: "Oakindle",
    element: "grove",
    image: "/creatures/acornib.png",
    evolvedImage: "/creatures/oakindle.png",
    personality: "Shy at first, steadfast forever.",
    gift: "Strong against Tide",
    color: "#7d753b",
    softColor: "#ece8c8",
  },
  {
    id: "petaloo",
    name: "Petaloo",
    evolution: "Bloomelope",
    element: "grove",
    image: "/creatures/petaloo.png",
    evolvedImage: "/creatures/bloomelope.png",
    personality: "Gentle, graceful, and quick to comfort.",
    gift: "Strong against Tide",
    color: "#799243",
    softColor: "#edf0d0",
  },
  {
    id: "whifflet",
    name: "Whifflet",
    evolution: "Skyswoop",
    element: "gale",
    image: "/creatures/whifflet.png",
    evolvedImage: "/creatures/skyswoop.png",
    personality: "Watchful, cuddly, and light on its paws.",
    gift: "Strong against Flame",
    color: "#659eb6",
    softColor: "#e1edf3",
  },
  {
    id: "kitelin",
    name: "Kitelin",
    evolution: "Cirrusail",
    element: "gale",
    image: "/creatures/kitelin.png",
    evolvedImage: "/creatures/cirrusail.png",
    personality: "Dreamy, inventive, and always listening.",
    gift: "Strong against Flame",
    color: "#8179aa",
    softColor: "#ebe6f3",
  },
  {
    id: "zippit",
    name: "Zippit",
    evolution: "Lumifang",
    element: "spark",
    image: "/creatures/zippit.png",
    evolvedImage: "/creatures/lumifang.png",
    personality: "Quick-witted, daring, and wonderfully silly.",
    gift: "Strong against Gale",
    color: "#c68a21",
    softColor: "#f9edbd",
  },
  {
    id: "blinkbug",
    name: "Blinkbug",
    evolution: "Radiantle",
    element: "spark",
    image: "/creatures/blinkbug.png",
    evolvedImage: "/creatures/radiantle.png",
    personality: "Patient, bright, and fond of little victories.",
    gift: "Strong against Gale",
    color: "#a96f20",
    softColor: "#f7e8b9",
  },
];

const fusionFamily = (
  id: string,
  forms: [string, string, string, string],
  elements: [ElementId, ElementId],
  color: string,
  softColor: string,
): CreatureDefinition => ({
  id: `fusion-${id}`,
  name: forms[0],
  evolution: forms[1],
  element: elements[0],
  elements,
  fusion: true,
  image: `/fusions/${forms[0].toLowerCase()}.png`,
  evolvedImage: `/fusions/${forms[1].toLowerCase()}.png`,
  personality: `A rare ${elements[0]}–${elements[1]} bond born from two legends.`,
  gift: "Carries both parent elements",
  color,
  softColor,
});

export const FUSION_CREATURES: CreatureDefinition[] = [
  fusionFamily("flame-flame", ["Embercub", "Pyreling", "Infernohart", "Solvulcan"], ["flame", "flame"], "#d95f43", "#fde1cf"),
  fusionFamily("flame-tide", ["Steambit", "Mistfin", "Geysermane", "Tempestherm"], ["flame", "tide"], "#a56f78", "#eee3e5"),
  fusionFamily("flame-grove", ["Ashsprout", "Cinderbloom", "Wildfirehart", "Worldflame"], ["flame", "grove"], "#a66e3d", "#eee5cf"),
  fusionFamily("flame-gale", ["Sootwing", "Flareglide", "Phoenixail", "Sunstorm"], ["flame", "gale"], "#b76d65", "#f3e2dc"),
  fusionFamily("flame-spark", ["Sparkoal", "Arcinder", "Thunderflare", "Voltalion"], ["flame", "spark"], "#c67635", "#f6e7c9"),
  fusionFamily("tide-tide", ["Droplet", "Rivulet", "Abyssalume", "Leviatide"], ["tide", "tide"], "#438ea8", "#dceef3"),
  fusionFamily("tide-grove", ["Mossdrop", "Reedfin", "Marshwarden", "Verdantide"], ["tide", "grove"], "#608e71", "#dfede1"),
  fusionFamily("tide-gale", ["Mistril", "Cloudfin", "Monsoonveil", "Skysea"], ["tide", "gale"], "#608fa9", "#e0edf2"),
  fusionFamily("tide-spark", ["Glimmer", "Currentkit", "Stormsurge", "Auroraflow"], ["tide", "spark"], "#6f87a2", "#e4e9ef"),
  fusionFamily("grove-grove", ["Seedkin", "Briarling", "Grovehorn", "Gaiaheart"], ["grove", "grove"], "#738b45", "#e7edd3"),
  fusionFamily("grove-gale", ["Leaflet", "Wisproot", "Canopywing", "Sylvanstorm"], ["grove", "gale"], "#6d927d", "#e2eee7"),
  fusionFamily("grove-spark", ["Budspark", "Voltavine", "Thunderbloom", "Worldlight"], ["grove", "spark"], "#8d8740", "#eeeacc"),
  fusionFamily("gale-gale", ["Pufflet", "Cirrukit", "Skywarden", "Aethercrest"], ["gale", "gale"], "#6c9bac", "#e3eff1"),
  fusionFamily("gale-spark", ["Flickerwing", "Boltbreeze", "Tempestlynx", "Heavenvolt"], ["gale", "spark"], "#8c879d", "#ece8f0"),
  fusionFamily("spark-spark", ["Glintbit", "Arclume", "Radiantcoil", "Starstorm"], ["spark", "spark"], "#b68729", "#f7edc4"),
];

export const ALL_CREATURES = [...CREATURES, ...FUSION_CREATURES];

export const ADVANCED_FORMS: Record<string, [EvolutionForm, EvolutionForm]> = {
  cindlet: [{ name: "Pyroclaw", image: "/creatures/pyroclaw.png" }, { name: "Solferno", image: "/creatures/solferno.png" }],
  ripplet: [{ name: "Tiderune", image: "/creatures/tiderune.png" }, { name: "Ocealume", image: "/creatures/ocealume.png" }],
  spriggle: [{ name: "Thornhart", image: "/creatures/thornhart.png" }, { name: "Elderbloom", image: "/creatures/elderbloom.png" }],
  zephyroo: [{ name: "Tempestail", image: "/creatures/tempestail.png" }, { name: "Aetherwing", image: "/creatures/aetherwing.png" }],
  glimbolt: [{ name: "Stormlynx", image: "/creatures/stormlynx.png" }, { name: "Aurorion", image: "/creatures/aurorion.png" }],
  solpup: [{ name: "Dayroar", image: "/creatures/dayroar.png" }, { name: "Helioleon", image: "/creatures/helioleon.png" }],
  flickaroo: [{ name: "Emberstride", image: "/creatures/emberstride.png" }, { name: "Furnacrown", image: "/creatures/furnacrown.png" }],
  dewfin: [{ name: "Tidesong", image: "/creatures/tidesong.png" }, { name: "Celestide", image: "/creatures/celestide.png" }],
  puddlepip: [{ name: "Cloudpaddle", image: "/creatures/cloudpaddle.png" }, { name: "Monsooncrest", image: "/creatures/monsooncrest.png" }],
  acornib: [{ name: "Oakwarden", image: "/creatures/oakwarden.png" }, { name: "Worldbough", image: "/creatures/worldbough.png" }],
  petaloo: [{ name: "Rosethicket", image: "/creatures/rosethicket.png" }, { name: "Floracrown", image: "/creatures/floracrown.png" }],
  whifflet: [{ name: "Cloudtalon", image: "/creatures/cloudtalon.png" }, { name: "Heavencrest", image: "/creatures/heavencrest.png" }],
  kitelin: [{ name: "Stratosylph", image: "/creatures/stratosylph.png" }, { name: "Aetherveil", image: "/creatures/aetherveil.png" }],
  zippit: [{ name: "Thundercoil", image: "/creatures/thundercoil.png" }, { name: "Voltitan", image: "/creatures/voltitan.png" }],
  blinkbug: [{ name: "Luxantler", image: "/creatures/luxantler.png" }, { name: "Starcarapace", image: "/creatures/starcarapace.png" }],
  "fusion-flame-flame": [{ name: "Infernohart", image: "/fusions/infernohart.png" }, { name: "Solvulcan", image: "/fusions/solvulcan.png" }],
  "fusion-flame-tide": [{ name: "Geysermane", image: "/fusions/geysermane.png" }, { name: "Tempestherm", image: "/fusions/tempestherm.png" }],
  "fusion-flame-grove": [{ name: "Wildfirehart", image: "/fusions/wildfirehart.png" }, { name: "Worldflame", image: "/fusions/worldflame.png" }],
  "fusion-flame-gale": [{ name: "Phoenixail", image: "/fusions/phoenixail.png" }, { name: "Sunstorm", image: "/fusions/sunstorm.png" }],
  "fusion-flame-spark": [{ name: "Thunderflare", image: "/fusions/thunderflare.png" }, { name: "Voltalion", image: "/fusions/voltalion.png" }],
  "fusion-tide-tide": [{ name: "Abyssalume", image: "/fusions/abyssalume.png" }, { name: "Leviatide", image: "/fusions/leviatide.png" }],
  "fusion-tide-grove": [{ name: "Marshwarden", image: "/fusions/marshwarden.png" }, { name: "Verdantide", image: "/fusions/verdantide.png" }],
  "fusion-tide-gale": [{ name: "Monsoonveil", image: "/fusions/monsoonveil.png" }, { name: "Skysea", image: "/fusions/skysea.png" }],
  "fusion-tide-spark": [{ name: "Stormsurge", image: "/fusions/stormsurge.png" }, { name: "Auroraflow", image: "/fusions/auroraflow.png" }],
  "fusion-grove-grove": [{ name: "Grovehorn", image: "/fusions/grovehorn.png" }, { name: "Gaiaheart", image: "/fusions/gaiaheart.png" }],
  "fusion-grove-gale": [{ name: "Canopywing", image: "/fusions/canopywing.png" }, { name: "Sylvanstorm", image: "/fusions/sylvanstorm.png" }],
  "fusion-grove-spark": [{ name: "Thunderbloom", image: "/fusions/thunderbloom.png" }, { name: "Worldlight", image: "/fusions/worldlight.png" }],
  "fusion-gale-gale": [{ name: "Skywarden", image: "/fusions/skywarden.png" }, { name: "Aethercrest", image: "/fusions/aethercrest.png" }],
  "fusion-gale-spark": [{ name: "Tempestlynx", image: "/fusions/tempestlynx.png" }, { name: "Heavenvolt", image: "/fusions/heavenvolt.png" }],
  "fusion-spark-spark": [{ name: "Radiantcoil", image: "/fusions/radiantcoil.png" }, { name: "Starstorm", image: "/fusions/starstorm.png" }],
};

const STARTERS = CREATURES.slice(0, 5);

const ELEMENT_LABELS: Record<ElementId, string> = {
  flame: "Flame",
  tide: "Tide",
  grove: "Grove",
  gale: "Gale",
  spark: "Spark",
};

const ELEMENT_MARKS: Record<ElementId, string> = {
  flame: "◆",
  tide: "●",
  grove: "✦",
  gale: "◒",
  spark: "ϟ",
};

const STRONG_AGAINST: Record<ElementId, ElementId> = {
  flame: "grove",
  grove: "tide",
  tide: "spark",
  spark: "gale",
  gale: "flame",
};

const ELEMENT_ORDER: ElementId[] = ["flame", "tide", "grove", "gale", "spark"];

export const fusionIdForElements = (first: ElementId, second: ElementId) => {
  const pair = [first, second].sort(
    (a, b) => ELEMENT_ORDER.indexOf(a) - ELEMENT_ORDER.indexOf(b),
  );
  return `fusion-${pair[0]}-${pair[1]}`;
};

export const fuseLegendaryPair = (game: GameState, firstId: string, secondId: string): GameState => {
  if (firstId === secondId) return { ...game, lastEvent: "Choose two different legendary parents." };
  const first = getCreature(firstId);
  const second = getCreature(secondId);
  if (first.fusion || second.fusion || !game.owned.includes(firstId) || !game.owned.includes(secondId)) {
    return { ...game, lastEvent: "Only two trusted original Monchibi legends can begin this ritual." };
  }
  if (getCreatureStage(game.creatures[firstId]) < 4 || getCreatureStage(game.creatures[secondId]) < 4) {
    return { ...game, lastEvent: "Both parents must reach their legendary fourth form first." };
  }
  const fusionId = fusionIdForElements(first.element, second.element);
  const fusion = getCreature(fusionId);
  if (game.owned.includes(fusionId)) {
    return { ...game, lastEvent: `${fusion.name}'s lineage is already safe in your sanctuary.` };
  }
  return {
    ...game,
    owned: [...game.owned, fusionId],
    trainerXp: game.trainerXp + 500,
    sunseeds: game.sunseeds + 100,
    fusionParents: { ...game.fusionParents, [fusionId]: [firstId, secondId] },
    lastEvent: `${fusion.name} was born from two legends! +500 Trainer XP · +100 Sunseeds`,
  };
};

export const getHomebaseTier = (game: GameState) => {
  const stages = game.owned.map((id) => getCreatureStage(game.creatures[id]));
  const fusions = game.owned.filter((id) => getCreature(id).fusion).length;
  if (fusions >= 5) return 5;
  if (fusions >= 1) return 4;
  if (stages.some((stage) => stage >= 4)) return 3;
  if (stages.some((stage) => stage >= 2)) return 2;
  return 1;
};

export const CAPTURE_THRESHOLDS = [
  650, 1650, 3000, 4800, 7000, 9600, 12600, 16000, 19800, 24000,
  28600, 33600, 39000,
];
const STORAGE_KEY = "monchibis-mosslight-v1";
const FOCUS_STORAGE_KEY = "monchibis-focus-v1";

const getCreature = (id: string) =>
  ALL_CREATURES.find((creature) => creature.id === id) ?? CREATURES[0];

export const getCreatureStage = (progress: Partial<CreatureProgress>) =>
  Math.max(1, Math.min(4, progress.stage ?? (progress.evolved ? 2 : 1)));

export const getCreatureForm = (id: string, progress: Partial<CreatureProgress>): EvolutionForm => {
  const creature = getCreature(id);
  const stage = getCreatureStage(progress);
  if (stage === 1) return { name: creature.name, image: creature.image };
  if (stage === 2) return { name: creature.evolution, image: creature.evolvedImage };
  return ADVANCED_FORMS[id]?.[stage - 3] ?? { name: creature.evolution, image: creature.evolvedImage };
};

const freshProgress = (): CreatureProgress => ({
  level: 1,
  xp: 0,
  stage: 1,
  evolved: false,
  power: 0,
  speed: 0,
  heart: 0,
});

export const createInitialGame = (): GameState => ({
  version: 4,
  started: false,
  activeTeam: [],
  owned: [],
  creatures: Object.fromEntries(
    ALL_CREATURES.map((creature) => [creature.id, freshProgress()]),
  ),
  sunseeds: 40,
  trainerXp: 0,
  wins: 0,
  battle: 1,
  enemyId: "spriggle",
  enemyHp: 405,
  enemyMaxHp: 405,
  cheersThisBattle: 0,
  upgradesBought: 0,
  lastEvent: "Choose two companions to begin.",
  sessionStartedAt: Date.now(),
  lastSavedAt: Date.now(),
  fusionParents: {},
});

const createInitialFocusTimer = (): FocusTimerState => ({
  version: 1,
  mode: "focus",
  durationSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  running: false,
  endsAt: null,
  completedFocuses: 0,
  intention: "",
});

export const migrateGame = (saved: Partial<GameState>): GameState | null => {
  if (![1, 2, 3, 4].includes(saved.version ?? 0)) return null;
  const fresh = createInitialGame();
  const knownIds = new Set(ALL_CREATURES.map((creature) => creature.id));
  const savedCreatures = saved.creatures ?? {};
  const creatures = Object.fromEntries(ALL_CREATURES.map((creature) => {
    const prior = savedCreatures[creature.id] ?? {};
    const stage = (saved.version ?? 0) >= 3 ? getCreatureStage(prior) : prior.evolved ? 2 : 1;
    return [creature.id, { ...freshProgress(), ...prior, stage, evolved: stage >= 2 }];
  }));
  const activeTeam = (saved.activeTeam ?? []).filter((id) => knownIds.has(id)).slice(0, 2);
  const owned = Array.from(
    new Set([...(saved.owned ?? []).filter((id) => knownIds.has(id)), ...activeTeam]),
  );
  const enemyId = saved.enemyId && knownIds.has(saved.enemyId) ? saved.enemyId : fresh.enemyId;

  return {
    ...fresh,
    ...saved,
    version: 4,
    activeTeam,
    owned,
    creatures,
    enemyId,
    fusionParents: saved.fusionParents ?? {},
  };
};

const xpForNextCreatureLevel = (level: number) => 105 + level * 55;
const trainerLevel = (xp: number) => Math.floor(Math.sqrt(xp / 80)) + 1;
const trainerLevelFloor = (level: number) => (level - 1) ** 2 * 80;
const trainerLevelCeiling = (level: number) => level ** 2 * 80;

const chooseNextEnemy = (battle: number, activeTeam: string[]) => {
  const choices = CREATURES.filter(
    (creature) => !activeTeam.includes(creature.id),
  );
  return choices[battle % choices.length]?.id ?? CREATURES[battle % 5].id;
};

export const getAutoDamage = (game: GameState) => {
  const enemy = getCreature(game.enemyId);
  return game.activeTeam.reduce((total, id) => {
    const creature = getCreature(id);
    const progress = game.creatures[id];
    const elements = creature.elements ?? [creature.element];
    const advantage = elements.some((element) => STRONG_AGAINST[element] === enemy.element) ? 1.2 : 1;
    const evolution = [1, 1.28, 1.62, 2.05][getCreatureStage(progress) - 1];
    return total + (5 + progress.level * 2.1 + progress.power * 3.4) * advantage * evolution;
  }, 0);
};

const levelCreature = (
  progress: CreatureProgress,
  xpGain: number,
): { progress: CreatureProgress; evolvedNow: boolean; newStage: number } => {
  let xp = progress.xp + xpGain;
  let level = progress.level;
  let stage = getCreatureStage(progress);
  let evolvedNow = false;

  while (level < 12 && xp >= xpForNextCreatureLevel(level)) {
    xp -= xpForNextCreatureLevel(level);
    level += 1;
  }

  const nextStage = stage === 1 && level >= 3 ? 2 : stage === 2 && level >= 6 ? 3 : stage === 3 && level >= 10 ? 4 : stage;
  if (nextStage !== stage) {
    stage = nextStage;
    evolvedNow = true;
  }

  return {
    progress: { ...progress, xp, level, stage, evolved: stage >= 2 },
    evolvedNow,
    newStage: stage,
  };
};

export function resolveStrike(
  game: GameState,
  damage: number,
  cheerXp = 0,
): { game: GameState; evolvedId?: string; evolvedStage?: number } {
  const trainerGain = Math.min(
    cheerXp,
    Math.max(0, 30 - game.cheersThisBattle * 2),
  );
  const hp = Math.max(0, game.enemyHp - damage);

  if (hp > 0) {
    return {
      game: {
        ...game,
        enemyHp: hp,
        trainerXp: game.trainerXp + trainerGain,
        cheersThisBattle: game.cheersThisBattle + (cheerXp > 0 ? 1 : 0),
        lastEvent:
          cheerXp > 0
            ? trainerGain > 0
              ? `Your cheer sped things up! +${trainerGain} Trainer XP`
              : "Your cheer sped up the battle. The XP boost is full for this round."
            : game.lastEvent,
      },
    };
  }

  const nextBattle = game.battle + 1;
  const enemy = getCreature(game.enemyId);
  const baseTrainerReward = 14 + Math.min(14, game.battle);
  const creatureXpReward = 22 + Math.min(12, game.battle);
  const heartBonus = game.activeTeam.reduce(
    (total, id) => total + game.creatures[id].heart * 2,
    0,
  );
  const seedReward = 18 + Math.min(24, game.battle * 2) + heartBonus;
  const nextCreatures = { ...game.creatures };

  const evolutionEvents: EvolutionEvent[] = [];
  for (const [index, id] of game.activeTeam.entries()) {
    const result = levelCreature(
      nextCreatures[id],
      Math.max(12, creatureXpReward - index * 4),
    );
    nextCreatures[id] = result.progress;
    if (result.evolvedNow) evolutionEvents.push({ id, stage: result.newStage });
  }

  const firstEvolution = evolutionEvents[0];
  const evolutionBonus = evolutionEvents.reduce(
    (sum, event) => sum + ({ 2: 180, 3: 260, 4: 420 }[event.stage] ?? 0),
    0,
  );
  const nextEnemyId = chooseNextEnemy(nextBattle, game.activeTeam);
  const nextEnemyMaxHp = 360 + nextBattle * 45;

  return {
    evolvedId: firstEvolution?.id,
    evolvedStage: firstEvolution?.stage,
    game: {
      ...game,
      creatures: nextCreatures,
      sunseeds: game.sunseeds + seedReward,
      trainerXp:
        game.trainerXp + trainerGain + baseTrainerReward + evolutionBonus,
      wins: game.wins + 1,
      battle: nextBattle,
      enemyId: nextEnemyId,
      enemyHp: nextEnemyMaxHp,
      enemyMaxHp: nextEnemyMaxHp,
      cheersThisBattle: 0,
      lastEvent: firstEvolution
        ? `${getCreatureForm(firstEvolution.id, nextCreatures[firstEvolution.id]).name} awakened! +${evolutionBonus} Trainer XP`
        : `${enemy.name} was calmed. +${seedReward} Sunseeds · +${baseTrainerReward} Trainer XP`,
    },
  };
}

function ProgressBar({
  value,
  max,
  label,
  tone = "leaf",
}: {
  value: number;
  max: number;
  label: string;
  tone?: "leaf" | "coral" | "blue" | "gold";
}) {
  const percent = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  return (
    <div
      className={`progress-track progress-${tone}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(max)}
      aria-valuenow={Math.round(value)}
    >
      <span style={{ width: `${percent}%` }} />
    </div>
  );
}

function MossIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg className={`moss-icon ${className}`} aria-hidden="true">
      <use href={`/brand/icons.svg#${name}`} />
    </svg>
  );
}

function CreatureArt({
  id,
  progress,
  className = "",
}: {
  id: string;
  progress: CreatureProgress;
  className?: string;
}) {
  const creature = getCreature(id);
  const form = getCreatureForm(id, progress);
  return (
    <img
      className={`creature-art ${className}`}
      src={form.image}
      alt={`${form.name}, ${ELEMENT_LABELS[creature.element]} Monchibi`}
      width={420}
      height={420}
      draggable={false}
    />
  );
}

function OpeningScreen({ onFinish }: { onFinish: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(14);
  const progress = Math.min(100, (currentTime / Math.max(0.1, duration)) * 100);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    void video.play();
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <main className="opening-screen" aria-label="Monchibis cartoon opening">
      <div className="opening-ambient" aria-hidden="true" />
      <header className="opening-topbar">
        <div className="opening-brand">
          <span aria-hidden="true">✦</span>
          <div><b>MONCHIBIS</b><small>A Mosslight Hollow cartoon</small></div>
        </div>
        <button className="opening-skip" type="button" onClick={onFinish}>
          Skip opening <span aria-hidden="true">→</span>
        </button>
      </header>

      <section className="opening-stage" aria-label="Opening movie player">
        <div className="opening-kicker"><span>Now playing</span><b>Chapter one · A hidden world awakens</b></div>
        <div className="opening-frame">
          <video
            ref={videoRef}
            src="/video/monchibis-opening.mp4"
            poster="/video/monchibis-opening-poster.png"
            autoPlay
            muted={muted}
            playsInline
            preload="auto"
            aria-label="A fourteen-second Monchibis cartoon introducing Mosslight Hollow"
            onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 14)}
            onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={onFinish}
          />
          {!playing && currentTime < duration - 0.2 ? (
            <button className="opening-play" type="button" onClick={togglePlayback} aria-label="Play opening movie">
              <span aria-hidden="true">▶</span><b>Play opening</b>
            </button>
          ) : null}
          <div className="opening-scanlines" aria-hidden="true" />
        </div>

        <div className="opening-controls">
          <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause opening movie" : "Play opening movie"}>
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span> {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={toggleSound} aria-pressed={!muted}>
            <span aria-hidden="true">{muted ? "♪" : "♫"}</span> {muted ? "Turn sound on" : "Sound is on"}
          </button>
          <div
            className="opening-progress"
            role="progressbar"
            aria-label="Opening movie progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
          <time>{Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, "0")} / 0:14</time>
        </div>
        <p className="opening-note">The adventure begins as soon as the opening ends.</p>
      </section>
    </main>
  );
}

export default function Home() {
  const [game, setGame] = useState<GameState>(createInitialGame);
  const [selected, setSelected] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [openingOpen, setOpeningOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [evolutionEvent, setEvolutionEvent] = useState<EvolutionEvent | null>(null);
  const [sessionNow, setSessionNow] = useState(0);
  const [cheerPulse, setCheerPulse] = useState(false);
  const [focusTimer, setFocusTimer] = useState<FocusTimerState>(createInitialFocusTimer);
  const lastCheerAt = useRef(0);

  useEffect(() => {
    const loadTimer = window.setTimeout(() => {
      let shouldPlayOpening = true;
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = migrateGame(JSON.parse(saved) as Partial<GameState>);
          if (parsed) {
            shouldPlayOpening = !parsed.started;
            const elapsedMinutes = Math.max(
              0,
              Math.floor((Date.now() - parsed.lastSavedAt) / 60000),
            );
            const restedSeeds = Math.min(120, elapsedMinutes * 2);
            setGame({
              ...parsed,
              sunseeds: parsed.sunseeds + restedSeeds,
              sessionStartedAt: Date.now(),
              lastSavedAt: Date.now(),
              lastEvent:
                restedSeeds > 0
                  ? `Welcome back. Your team found ${restedSeeds} rested Sunseeds.`
                  : parsed.lastEvent,
            });
          }
        }
        const savedFocus = window.localStorage.getItem(FOCUS_STORAGE_KEY);
        if (savedFocus) {
          const parsedFocus = JSON.parse(savedFocus) as Partial<FocusTimerState>;
          if (parsedFocus.version === 1) {
            setFocusTimer({ ...createInitialFocusTimer(), ...parsedFocus });
          }
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      } finally {
        setSessionNow(Date.now());
        setOpeningOpen(shouldPlayOpening);
        setReady(true);
      }
    }, 0);
    return () => window.clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const saveTimer = window.setTimeout(() => {
      const snapshot = { ...game, lastSavedAt: Date.now() };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    }, 250);
    return () => window.clearTimeout(saveTimer);
  }, [game, ready]);

  useEffect(() => {
    if (!ready) return;
    const saveTimer = window.setTimeout(() => {
      window.localStorage.setItem(FOCUS_STORAGE_KEY, JSON.stringify(focusTimer));
    }, 250);
    return () => window.clearTimeout(saveTimer);
  }, [focusTimer, ready]);

  useEffect(() => {
    const timer = window.setInterval(() => setSessionNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const focusSecondsLeft = focusTimer.running && focusTimer.endsAt
    ? Math.max(0, Math.ceil((focusTimer.endsAt - sessionNow) / 1000))
    : focusTimer.remainingSeconds;
  const focusLocked = focusTimer.running && focusTimer.mode === "focus";

  useEffect(() => {
    if (!ready || !focusTimer.running || focusSecondsLeft > 0) return;
    const completionTimer = window.setTimeout(() => {
      if (focusTimer.mode === "focus") {
        const completedFocuses = focusTimer.completedFocuses + 1;
        const longBreak = completedFocuses % 4 === 0;
        const nextSeconds = longBreak ? 15 * 60 : 5 * 60;
        setFocusTimer((current) => ({
          ...current,
          mode: longBreak ? "long-break" : "short-break",
          durationSeconds: nextSeconds,
          remainingSeconds: nextSeconds,
          running: false,
          endsAt: null,
          completedFocuses,
        }));
        setGame((current) => ({
          ...current,
          sunseeds: current.sunseeds + 50,
          trainerXp: current.trainerXp + 40,
          lastEvent: "Focus complete! +50 Sunseeds · +40 Trainer XP. Your play break is ready.",
        }));
      } else {
        setFocusTimer((current) => ({
          ...current,
          mode: "focus",
          durationSeconds: 25 * 60,
          remainingSeconds: 25 * 60,
          running: false,
          endsAt: null,
        }));
        setGame((current) => ({
          ...current,
          lastEvent: "Break complete. Your next calm focus block is ready whenever you are.",
        }));
      }
    }, 0);
    return () => window.clearTimeout(completionTimer);
  }, [focusSecondsLeft, focusTimer.completedFocuses, focusTimer.mode, focusTimer.running, ready]);

  const totalSpeed = game.activeTeam.reduce(
    (sum, id) => sum + game.creatures[id].speed,
    0,
  );
  const autoInterval = Math.max(560, 1180 - totalSpeed * 70);

  useEffect(() => {
    if (!ready || !game.started || evolutionEvent) return;
    const timer = window.setInterval(() => {
      setGame((current) => {
        const result = resolveStrike(current, getAutoDamage(current));
        if (result.evolvedId && result.evolvedStage) setEvolutionEvent({ id: result.evolvedId, stage: result.evolvedStage });
        return result.game;
      });
    }, autoInterval);
    return () => window.clearInterval(timer);
  }, [ready, game.started, autoInterval, evolutionEvent]);

  const currentTrainerLevel = trainerLevel(game.trainerXp);
  const trainerFloor = trainerLevelFloor(currentTrainerLevel);
  const trainerCeiling = trainerLevelCeiling(currentTrainerLevel);
  const enemy = getCreature(game.enemyId);
  const enemyStage = game.battle >= 30 ? 4 : game.battle >= 16 ? 3 : game.battle >= 9 ? 2 : 1;
  const enemyProgress: CreatureProgress = {
    ...freshProgress(),
    level: Math.min(12, Math.max(1, Math.ceil(game.battle / 3))),
    stage: enemyStage,
    evolved: enemyStage >= 2,
  };
  const unowned = CREATURES.filter(
    (creature) => !game.owned.includes(creature.id),
  );
  const baseOwnedCount = game.owned.filter((id) => !getCreature(id).fusion).length;
  const capturesMade = Math.max(0, baseOwnedCount - 2);
  const nextCaptureThreshold = CAPTURE_THRESHOLDS[capturesMade];
  const activeHasAdvantage = game.activeTeam.some(
    (id) => (getCreature(id).elements ?? [getCreature(id).element]).some(
      (element) => STRONG_AGAINST[element] === enemy.element,
    ),
  );
  const sessionSeconds = Math.max(
    0,
    Math.floor((sessionNow - game.sessionStartedAt) / 1000),
  );
  const sessionLabel = `${Math.floor(sessionSeconds / 60)}:${String(sessionSeconds % 60).padStart(2, "0")}`;
  const focusLabel = `${String(Math.floor(focusSecondsLeft / 60)).padStart(2, "0")}:${String(focusSecondsLeft % 60).padStart(2, "0")}`;
  const focusProgress = Math.max(
    0,
    Math.min(1, 1 - focusSecondsLeft / Math.max(1, focusTimer.durationSeconds)),
  );

  const breakSteps = [
    { label: "Choose your team", done: game.started },
    { label: "Win 3 calm battles", done: game.wins >= 3 },
    { label: "Buy one upgrade", done: game.upgradesBought >= 1 },
    {
      label: "Help a partner evolve",
      done: Object.values(game.creatures).some((creature) => creature.evolved),
    },
  ];

  const toggleSelected = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length < 2
          ? [...current, id]
          : current,
    );
  };

  const beginJourney = () => {
    if (selected.length !== 2) return;
    const enemyId = chooseNextEnemy(1, selected);
    setGame((current) => ({
      ...current,
      started: true,
      activeTeam: selected,
      owned: selected,
      enemyId,
      enemyHp: 405,
      enemyMaxHp: 405,
      sessionStartedAt: Date.now(),
      lastEvent: "Your partners have it handled. Cheer whenever you want to help.",
    }));
  };

  const cheer = () => {
    const now = Date.now();
    if (now - lastCheerAt.current < 220 || evolutionEvent || focusLocked) return;
    lastCheerAt.current = now;
    setCheerPulse(true);
    window.setTimeout(() => setCheerPulse(false), 180);
    setGame((current) => {
      const damage = getAutoDamage(current) * 0.62 + 3;
      const result = resolveStrike(current, damage, 2);
      if (result.evolvedId && result.evolvedStage) setEvolutionEvent({ id: result.evolvedId, stage: result.evolvedStage });
      return result.game;
    });
  };

  const buyUpgrade = (id: string, upgrade: UpgradeId) => {
    if (focusLocked) return;
    setGame((current) => {
      const progress = current.creatures[id];
      const currentRank = progress[upgrade];
      const cost = 24 + currentRank * 24 + progress.level * 4;
      if (current.sunseeds < cost) {
        return {
          ...current,
          lastEvent: `You need ${cost - current.sunseeds} more Sunseeds for that upgrade. Battles keep earning them.`,
        };
      }
      return {
        ...current,
        sunseeds: current.sunseeds - cost,
        upgradesBought: current.upgradesBought + 1,
        creatures: {
          ...current.creatures,
          [id]: { ...progress, [upgrade]: currentRank + 1 },
        },
        lastEvent: `${getCreature(id).name}'s ${upgrade} grew to rank ${currentRank + 1}.`,
      };
    });
  };

  const capture = (id: string) => {
    if (focusLocked || !nextCaptureThreshold || game.trainerXp < nextCaptureThreshold) return;
    setGame((current) => {
      if (current.owned.includes(id)) return current;
      const currentBaseOwned = current.owned.filter((ownedId) => !getCreature(ownedId).fusion).length;
      const currentCaptures = Math.max(0, currentBaseOwned - 2);
      const threshold = CAPTURE_THRESHOLDS[currentCaptures];
      if (!threshold || current.trainerXp < threshold) return current;
      return {
        ...current,
        owned: [...current.owned, id],
        lastEvent: `${getCreature(id).name} chose to join you! Open Homebase to change partners.`,
      };
    });
  };

  const swapTeamMember = (incomingId: string, slot: number) => {
    setGame((current) => {
      if (current.activeTeam.includes(incomingId)) return current;
      const activeTeam = [...current.activeTeam];
      activeTeam[slot] = incomingId;
      return {
        ...current,
        activeTeam,
        lastEvent: `${getCreature(incomingId).name} joined the active team.`,
      };
    });
  };

  const fuseLegends = (firstId: string, secondId: string) => {
    setGame((current) => fuseLegendaryPair(current, firstId, secondId));
  };

  const selectTimerMode = (mode: TimerMode) => {
    if (focusTimer.running) return;
    const seconds = mode === "focus" ? 25 * 60 : mode === "short-break" ? 5 * 60 : 15 * 60;
    setFocusTimer((current) => ({
      ...current,
      mode,
      durationSeconds: seconds,
      remainingSeconds: seconds,
      endsAt: null,
    }));
  };

  const toggleFocusTimer = () => {
    setFocusTimer((current) => {
      if (current.running) {
        const remainingSeconds = current.endsAt
          ? Math.max(0, Math.ceil((current.endsAt - Date.now()) / 1000))
          : current.remainingSeconds;
        return { ...current, running: false, endsAt: null, remainingSeconds };
      }
      const remainingSeconds = current.remainingSeconds > 0
        ? current.remainingSeconds
        : current.durationSeconds;
      return {
        ...current,
        running: true,
        remainingSeconds,
        endsAt: Date.now() + remainingSeconds * 1000,
      };
    });
  };

  const resetFocusTimer = () => {
    setFocusTimer((current) => ({
      ...current,
      running: false,
      endsAt: null,
      remainingSeconds: current.durationSeconds,
    }));
  };

  const skipFocusTimer = () => {
    setFocusTimer((current) => {
      const nextMode: TimerMode = current.mode === "focus" ? "short-break" : "focus";
      const seconds = nextMode === "focus" ? 25 * 60 : 5 * 60;
      return {
        ...current,
        mode: nextMode,
        durationSeconds: seconds,
        remainingSeconds: seconds,
        running: false,
        endsAt: null,
      };
    });
  };

  const resetGame = () => {
    if (!window.confirm("Start over and choose a new first team? This clears saved progress on this device.")) return;
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(FOCUS_STORAGE_KEY);
    setSelected([]);
    setCollectionOpen(false);
    setGuideOpen(false);
    setEvolutionEvent(null);
    setOpeningOpen(true);
    setGame(createInitialGame());
    setFocusTimer(createInitialFocusTimer());
  };

  if (!ready) {
    return (
      <main className="loading-screen" aria-live="polite">
        <div className="loading-leaf" aria-hidden="true">✦</div>
        <p>Opening the path to Mosslight Hollow…</p>
      </main>
    );
  }

  if (openingOpen) {
    return <OpeningScreen onFinish={() => setOpeningOpen(false)} />;
  }

  if (!game.started) {
    return (
      <main className="onboarding-shell">
        <div className="paper-grain" aria-hidden="true" />
        <header className="onboarding-header">
          <img className="onboarding-logo" src="/brand/mosslight-logo.svg" alt="Monchibis — Mosslight Hollow" />
          <div className="onboarding-actions">
            <button className="quiet-button icon-button" type="button" onClick={() => setOpeningOpen(true)}><MossIcon name="opening" />Replay opening</button>
            <button className="quiet-button icon-button" type="button" onClick={() => setGuideOpen(true)}><MossIcon name="help" />How to play</button>
          </div>
        </header>

        <section className="onboarding-intro" aria-labelledby="choose-heading">
          <p className="chapter-label">Chapter one · A new friendship</p>
          <h2 id="choose-heading">Choose two companions.</h2>
          <p>
            There is no wrong team. Battles happen automatically, and you can
            cheer to help whenever your break allows.
          </p>
          <div className="selection-count" aria-live="polite">
            <span>{selected.length}</span> of 2 chosen
          </div>
        </section>

        <section className="starter-grid" aria-label="Five starter Monchibis">
          {STARTERS.map((creature) => {
            const isSelected = selected.includes(creature.id);
            const selectionBlocked = selected.length === 2 && !isSelected;
            return (
              <button
                key={creature.id}
                className={`starter-card ${isSelected ? "is-selected" : ""}`}
                style={{
                  "--creature-color": creature.color,
                  "--creature-soft": creature.softColor,
                } as React.CSSProperties}
                type="button"
                onClick={() => toggleSelected(creature.id)}
                aria-pressed={isSelected}
                disabled={selectionBlocked}
              >
                <span className="starter-check" aria-hidden="true">
                  {isSelected ? "✓" : "+"}
                </span>
                <span className="element-ribbon">
                  {ELEMENT_MARKS[creature.element]} {ELEMENT_LABELS[creature.element]}
                </span>
                <img
                  src={creature.image}
                  alt=""
                  width={360}
                  height={360}
                  draggable={false}
                />
                <span className="starter-copy">
                  <strong>{creature.name}</strong>
                  <span>{creature.personality}</span>
                  <small>{creature.gift}</small>
                </span>
              </button>
            );
          })}
        </section>

        <div className="start-journey-bar">
          <div>
            <strong>{selected.length === 2 ? "Your team is ready." : "Pick any two that make you smile."}</strong>
            <span>Progress saves automatically on this device.</span>
          </div>
          <button
            className="primary-button"
            type="button"
            onClick={beginJourney}
            disabled={selected.length !== 2}
          >
            Enter Mosslight Hollow <span aria-hidden="true">→</span>
          </button>
        </div>

        <GuideDialog open={guideOpen} onClose={() => setGuideOpen(false)} onReset={resetGame} showReset={false} />
      </main>
    );
  }

  return (
    <main className={`game-shell ${focusLocked ? "focus-is-running" : ""}`}>
      <div className="paper-grain" aria-hidden="true" />
      <header className="game-header">
        <a className="brand-lockup" href="#battle" aria-label="Monchibis battle clearing">
          <img src="/brand/mosslight-logo.svg" alt="" />
        </a>

        <div className="trainer-status" aria-label={`Trainer level ${currentTrainerLevel}`}>
          <div className="trainer-line">
            <span>Trainer level {currentTrainerLevel}</span>
            <b>{Math.round(game.trainerXp - trainerFloor)} / {trainerCeiling - trainerFloor} XP</b>
          </div>
          <ProgressBar
            value={game.trainerXp - trainerFloor}
            max={trainerCeiling - trainerFloor}
            label={`Trainer experience toward level ${currentTrainerLevel + 1}`}
            tone="gold"
          />
        </div>

        <div className="header-actions">
          <div className="seed-count" aria-label={`${game.sunseeds} Sunseeds`}>
            <MossIcon name="seed" /><b>{game.sunseeds}</b><small>Sunseeds</small>
          </div>
          <button className="quiet-button icon-button" type="button" onClick={() => setCollectionOpen(true)}><MossIcon name="home" />Homebase</button>
          <button className="quiet-button icon-button header-opening-button" type="button" onClick={() => setOpeningOpen(true)}><MossIcon name="opening" />Opening</button>
          <button className="quiet-button icon-button" type="button" onClick={() => setGuideOpen(true)}><MossIcon name="help" />Help</button>
        </div>
      </header>

      <div className="game-layout">
        <aside className="team-panel" aria-labelledby="team-heading">
          <div className="panel-heading">
            <div><p className="eyebrow">Your partners</p><h2 id="team-heading">Active team</h2></div>
            <button className="text-button" type="button" onClick={() => setCollectionOpen(true)}>Change</button>
          </div>

          <div className="team-stack">
            {game.activeTeam.map((id) => {
              const creature = getCreature(id);
              const progress = game.creatures[id];
              const form = getCreatureForm(id, progress);
              const stage = getCreatureStage(progress);
              const nextLevelXp = xpForNextCreatureLevel(progress.level);
              return (
                <article
                  className="team-card"
                  key={id}
                  style={{ "--creature-color": creature.color, "--creature-soft": creature.softColor } as React.CSSProperties}
                >
                  <div className="team-card-top">
                    <CreatureArt id={id} progress={progress} className="team-card-art" />
                    <div>
                      <span className="element-tag">{ELEMENT_MARKS[creature.element]} {ELEMENT_LABELS[creature.element]}</span>
                      <h3>{form.name}</h3>
                      <p>Level {progress.level} · Form {stage} of 4</p>
                    </div>
                  </div>
                  <div className="level-row"><span>Growth</span><b>{Math.round(progress.xp)} / {nextLevelXp}</b></div>
                  <ProgressBar value={progress.xp} max={nextLevelXp} label={`${creature.name} growth`} tone="leaf" />
                  <div className="upgrade-row" aria-label={`Upgrade ${creature.name}`}>
                    {(["power", "speed", "heart"] as UpgradeId[]).map((upgrade) => {
                      const rank = progress[upgrade];
                      const cost = 24 + rank * 24 + progress.level * 4;
                      return (
                        <button
                          key={upgrade}
                          type="button"
                          onClick={() => buyUpgrade(id, upgrade)}
                          disabled={focusLocked}
                          aria-label={`Upgrade ${creature.name} ${upgrade} to rank ${rank + 1} for ${cost} Sunseeds`}
                        >
                          <span>{upgrade === "power" ? "◆" : upgrade === "speed" ? "➜" : "♥"}</span>
                          <b>{upgrade}</b>
                          <small>Lv {rank} · {cost} ✦</small>
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </aside>

        <section className="battle-column" id="battle" aria-labelledby="battle-heading">
          <div className="battle-intro">
            <div>
              <p className="chapter-label">Mosswood Crossing · Battle {game.battle}</p>
              <h2 id="battle-heading">The battle runs automatically.</h2>
            </div>
            <div className="auto-badge"><span aria-hidden="true" /> Auto-battling</div>
          </div>

          <div className={`battle-clearing ${cheerPulse ? "is-cheered" : ""}`}>
            <div className="battle-leaves" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i></div>

            <div className="party-sprite" aria-label="Your active Monchibis">
              {game.activeTeam.map((id, index) => (
                <CreatureArt key={id} id={id} progress={game.creatures[id]} className={`fighter fighter-${index + 1}`} />
              ))}
            </div>

            <div className="versus-mark" aria-hidden="true">VS</div>

            <div className="enemy-sprite">
              <div className="enemy-nameplate">
                <span>Wild {getCreatureForm(enemy.id, enemyProgress).name}</span>
                <small>Level {enemyProgress.level} · {ELEMENT_LABELS[enemy.element]}</small>
              </div>
              <CreatureArt id={enemy.id} progress={enemyProgress} className="enemy-art" />
              <div className="enemy-health">
                <div><span>Calm</span><b>{Math.ceil(game.enemyHp)} / {game.enemyMaxHp}</b></div>
                <ProgressBar value={game.enemyHp} max={game.enemyMaxHp} label={`Wild ${enemy.name} calm remaining`} tone="coral" />
              </div>
            </div>

            {activeHasAdvantage && <div className="matchup-note">Element match! Your team deals 20% more.</div>}
          </div>

          <div className="cheer-station">
            <div className="cheer-copy">
              <span className="step-number">1</span>
              <div><b>You can simply watch.</b><span>Your partners keep battling even when you do nothing.</span></div>
            </div>
            <button className="cheer-button" type="button" onClick={cheer} disabled={focusLocked}>
              <span className="cheer-icon" aria-hidden="true">✦</span>
              <span>
                <b>{focusLocked ? "Focus protected" : "Cheer!"}</b>
                <small>{focusLocked ? "Auto-battles continue quietly" : "Faster battle · +2 Trainer XP"}</small>
              </span>
            </button>
            <p className="cheer-limit">
              {focusLocked
                ? "Active play returns when the timer reaches your break. Your team keeps working too."
                : "Trainer XP bonus fills after 15 cheers each battle. Cheering still speeds things up."}
            </p>
          </div>

          <div className="event-strip" role="status" aria-live="polite">
            <span aria-hidden="true">✦</span>{game.lastEvent}
          </div>
        </section>

        <aside className="journey-panel">
          <section className={`focus-card mode-${focusTimer.mode}`} aria-labelledby="focus-heading">
            <div className="focus-card-heading">
              <div>
                <p className="eyebrow">Focus grove</p>
                <h2 id="focus-heading">Work, then wander.</h2>
              </div>
              <span className="focus-count" aria-label={`${focusTimer.completedFocuses} focus blocks completed`}>
                {focusTimer.completedFocuses} done
              </span>
            </div>
            <div className="timer-modes" aria-label="Choose timer type">
              <button type="button" className={focusTimer.mode === "focus" ? "is-selected" : ""} onClick={() => selectTimerMode("focus")} disabled={focusTimer.running}>Focus 25</button>
              <button type="button" className={focusTimer.mode === "short-break" ? "is-selected" : ""} onClick={() => selectTimerMode("short-break")} disabled={focusTimer.running}>Play 5</button>
              <button type="button" className={focusTimer.mode === "long-break" ? "is-selected" : ""} onClick={() => selectTimerMode("long-break")} disabled={focusTimer.running}>Rest 15</button>
            </div>
            <div
              className="timer-dial"
              style={{ "--timer-progress": `${focusProgress * 360}deg` } as React.CSSProperties}
              role="timer"
              aria-live="polite"
              aria-label={`${focusTimer.mode === "focus" ? "Focus" : "Break"} timer ${focusLabel}`}
            >
              <div>
                <strong>{focusLabel}</strong>
                <span>{focusTimer.mode === "focus" ? "quiet focus" : focusTimer.mode === "long-break" ? "long rest" : "play break"}</span>
              </div>
            </div>
            <label className="intention-field">
              <span>What will you finish?</span>
              <input
                type="text"
                value={focusTimer.intention}
                onChange={(event) => setFocusTimer((current) => ({ ...current, intention: event.target.value }))}
                placeholder="One small, clear task"
                maxLength={80}
              />
            </label>
            <div className="timer-actions">
              <button className="timer-primary" type="button" onClick={toggleFocusTimer}>
                {focusTimer.running ? "Pause" : focusTimer.mode === "focus" ? "Start focus" : "Start break"}
              </button>
              <button type="button" onClick={resetFocusTimer}>Reset</button>
              <button type="button" onClick={skipFocusTimer}>Skip</button>
            </div>
            <p className="focus-promise">
              {focusTimer.mode === "focus"
                ? "Your battles continue, but clicking rests. Finish the block for +50 Sunseeds and +40 Trainer XP."
                : "This is your play window—cheer, upgrade, and visit your grove."}
            </p>
          </section>

          <section className="break-card" aria-labelledby="break-heading">
            <div className="break-card-top">
              <div><p className="eyebrow">Your first five minutes</p><h2 id="break-heading">Break quest</h2></div>
              <span className="session-clock" aria-label={`Current session ${sessionLabel}`}>{sessionLabel}</span>
            </div>
            <ol className="quest-list">
              {breakSteps.map((step) => (
                <li key={step.label} className={step.done ? "is-done" : ""}>
                  <span aria-hidden="true">{step.done ? "✓" : ""}</span>{step.label}
                </li>
              ))}
            </ol>
            {breakSteps.every((step) => step.done) ? (
              <p className="stop-note"><b>Quest complete.</b> This is a good stopping point—everything is saved.</p>
            ) : (
              <p className="quiet-note">One small goal at a time. Leave whenever you need; nothing is lost.</p>
            )}
          </section>

          <section className="capture-card" aria-labelledby="capture-heading">
            <div className="section-rule"><span aria-hidden="true">✦</span></div>
            <p className="eyebrow">Grow your grove</p>
            <h2 id="capture-heading">Invite a new Monchibi</h2>
            {unowned.length > 0 && nextCaptureThreshold ? (
              <>
                <p>Trainer experience earns trust. At <b>{nextCaptureThreshold} total XP</b>, choose any new friend.</p>
                <div className="capture-progress-line"><span>{Math.min(game.trainerXp, nextCaptureThreshold)} / {nextCaptureThreshold} XP</span><b>{Math.max(0, nextCaptureThreshold - game.trainerXp)} to go</b></div>
                <ProgressBar value={game.trainerXp} max={nextCaptureThreshold} label="Progress toward next capture invitation" tone="blue" />
                <div className="capture-choices">
                  {unowned.map((creature) => (
                    <button
                      key={creature.id}
                      type="button"
                      onClick={() => capture(creature.id)}
                      disabled={focusLocked || game.trainerXp < nextCaptureThreshold}
                      style={{ "--creature-color": creature.color, "--creature-soft": creature.softColor } as React.CSSProperties}
                      aria-label={`Invite ${creature.name} to your grove`}
                    >
                      <img src={creature.image} alt="" width={120} height={120} />
                      <span><b>{creature.name}</b><small>{ELEMENT_LABELS[creature.element]}</small></span>
                      <i aria-hidden="true">+</i>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p className="all-found"><b>Your grove is complete.</b><br />All fifteen Monchibi families trust you.</p>
            )}
          </section>

          <section className="evolution-card" aria-labelledby="evolution-heading">
            <div className="evolution-art-pair" aria-hidden="true">
              <img src={getCreature(game.activeTeam[0]).image} alt="" />
              <span>→</span>
              <img src={getCreature(game.activeTeam[0]).evolvedImage} alt="" />
              <span>→</span>
              <img src={ADVANCED_FORMS[game.activeTeam[0]][0].image} alt="" />
              <span>→</span>
              <img src={ADVANCED_FORMS[game.activeTeam[0]][1].image} alt="" />
            </div>
            <div><p className="eyebrow">Four forms · one lifelong bond</p><h2 id="evolution-heading">Evolve at levels 3, 6, and 10</h2></div>
            <p>Each new form grows stronger and grants <b>180, 260, then 420 Trainer XP</b> toward new captures.</p>
          </section>
        </aside>
      </div>

      <footer className="game-footer">
        <span>Progress saved on this device</span>
        <span>Mosslight is designed for a satisfying break—not an endless obligation.</span>
      </footer>

      <GuideDialog open={guideOpen} onClose={() => setGuideOpen(false)} onReset={resetGame} showReset />
      <CollectionDialog
        open={collectionOpen}
        onClose={() => setCollectionOpen(false)}
        game={game}
        onSwap={swapTeamMember}
        onFuse={fuseLegends}
      />
      {evolutionEvent && (
        <EvolutionDialog event={evolutionEvent} onClose={() => setEvolutionEvent(null)} />
      )}
    </main>
  );
}

function GuideDialog({
  open,
  onClose,
  onReset,
  showReset,
}: {
  open: boolean;
  onClose: () => void;
  onReset: () => void;
  showReset: boolean;
}) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal-card guide-modal" role="dialog" aria-modal="true" aria-labelledby="guide-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close how to play">×</button>
        <p className="chapter-label">A tiny field guide</p>
        <h2 id="guide-title">How to play Monchibis</h2>
        <div className="guide-steps">
          <article><span>1</span><div><h3>Let them battle</h3><p>Your two partners attack automatically. There is no fail state and no punishment for leaving.</p></div></article>
          <article><span>2</span><div><h3>Cheer when you want</h3><p>Every click deals extra calming power and earns +2 Trainer XP, up to 30 bonus XP per battle.</p></div></article>
          <article><span>3</span><div><h3>Help them grow</h3><p>Power deals more damage, Speed attacks sooner, and Heart earns extra Sunseeds. Every family evolves at levels 3, 6, and 10.</p></div></article>
          <article><span>4</span><div><h3>Invite new friends</h3><p>Your total Trainer XP unlocks thirteen more Monchibi families. Every family has four forms to discover.</p></div></article>
          <article><span>5</span><div><h3>Unite two legends</h3><p>When two original families reach form four, visit Homebase. Their elemental bond awakens one of fifteen new fusion families without losing either parent.</p></div></article>
          <article><span>6</span><div><h3>Focus without losing progress</h3><p>Start a 25-minute focus block. Active clicking rests while battles continue, then your 5-minute play break opens.</p></div></article>
        </div>
        <div className="modal-actions">
          {showReset && <button className="danger-link" type="button" onClick={onReset}>Start over</button>}
          <button className="primary-button" type="button" onClick={onClose}>Got it—back to the hollow</button>
        </div>
      </section>
    </div>
  );
}

function CollectionDialog({
  open,
  onClose,
  game,
  onSwap,
  onFuse,
}: {
  open: boolean;
  onClose: () => void;
  game: GameState;
  onSwap: (id: string, slot: number) => void;
  onFuse: (firstId: string, secondId: string) => void;
}) {
  const [slot, setSlot] = useState(0);
  const [tab, setTab] = useState<"home" | "guide" | "fusion">("home");
  const [fusionPair, setFusionPair] = useState<string[]>([]);
  if (!open) return null;
  const tier = getHomebaseTier(game);
  const tierNames = ["", "Mossy Camp", "Lantern Lodge", "Canopy Haven", "Starroot Sanctuary", "Mythic Hollow"];
  const legendaryParents = CREATURES.filter(
    (creature) => game.owned.includes(creature.id) && getCreatureStage(game.creatures[creature.id]) >= 4,
  );
  const discoveredForms = ALL_CREATURES.reduce(
    (sum, creature) => sum + (game.owned.includes(creature.id) ? getCreatureStage(game.creatures[creature.id]) : 0),
    0,
  );
  const previewFusion = fusionPair.length === 2
    ? getCreature(fusionIdForElements(getCreature(fusionPair[0]).element, getCreature(fusionPair[1]).element))
    : null;
  const toggleFusionParent = (id: string) => setFusionPair((current) =>
    current.includes(id)
      ? current.filter((item) => item !== id)
      : current.length < 2 ? [...current, id] : [current[1], id],
  );
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal-card collection-modal" role="dialog" aria-modal="true" aria-labelledby="collection-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close homebase">×</button>
        <p className="chapter-label">A home that grows with every bond</p>
        <h2 id="collection-title">{tierNames[tier]}</h2>
        <div className="homebase-tabs" role="tablist" aria-label="Homebase sections">
          <button type="button" role="tab" aria-selected={tab === "home"} className={tab === "home" ? "is-selected" : ""} onClick={() => setTab("home")}>Home & team</button>
          <button type="button" role="tab" aria-selected={tab === "guide"} className={tab === "guide" ? "is-selected" : ""} onClick={() => setTab("guide")}>Field Guide <span>{discoveredForms}/120</span></button>
          <button type="button" role="tab" aria-selected={tab === "fusion"} className={tab === "fusion" ? "is-selected" : ""} onClick={() => setTab("fusion")}>Legend Fusion</button>
        </div>

        {tab === "home" && <>
          <div className={`homebase-scene homebase-tier-${tier}`}>
            <div className="homebase-sun" aria-hidden="true" />
            <div className="homebase-hills" aria-hidden="true" />
            <div className="homebase-lodge" aria-hidden="true"><i /><b /><span>✦</span></div>
            <div className="homebase-creatures" aria-label="Monchibis resting at home">
              {game.owned.slice(0, 7).map((id) => <CreatureArt key={id} id={id} progress={game.creatures[id]} />)}
            </div>
            <div className="homebase-tier-label"><span>Homebase {tier} of 5</span><b>{tierNames[tier]}</b></div>
          </div>
          <p>Choose which active partner to replace, then select a resting friend. New evolutions add lanterns, rooms, and magical gardens to this sanctuary.</p>
          <div className="slot-switcher" aria-label="Active team slot to replace">
            {game.activeTeam.map((id, index) => (
              <button key={id} type="button" className={slot === index ? "is-selected" : ""} onClick={() => setSlot(index)}>
                Replace {getCreatureForm(id, game.creatures[id]).name}
              </button>
            ))}
          </div>
          <div className="collection-grid home-collection">
            {ALL_CREATURES.filter((creature) => game.owned.includes(creature.id)).map((creature) => {
              const active = game.activeTeam.includes(creature.id);
              const progress = game.creatures[creature.id];
              const form = getCreatureForm(creature.id, progress);
              return (
                <button key={creature.id} type="button" className={`is-owned ${active ? "is-active" : ""}`} onClick={() => !active && onSwap(creature.id, slot)} disabled={active} style={{ "--creature-color": creature.color, "--creature-soft": creature.softColor } as React.CSSProperties}>
                  <CreatureArt id={creature.id} progress={progress} />
                  <span><b>{form.name}</b><small>{active ? `Active · Form ${getCreatureStage(progress)}` : `Level ${progress.level} · Form ${getCreatureStage(progress)}`}</small></span>
                </button>
              );
            })}
          </div>
        </>}

        {tab === "guide" && <div className="field-guide-panel">
          <div className="guide-progress-copy"><div><b>{discoveredForms} of 120 forms recorded</b><span>Every family has four life stages.</span></div><ProgressBar value={discoveredForms} max={120} label="Field Guide completion" tone="gold" /></div>
          <div className="field-guide-grid">
            {ALL_CREATURES.map((creature) => {
              const owned = game.owned.includes(creature.id);
              const stage = owned ? getCreatureStage(game.creatures[creature.id]) : 0;
              const forms = [
                { name: creature.name, image: creature.image },
                { name: creature.evolution, image: creature.evolvedImage },
                ...ADVANCED_FORMS[creature.id],
              ];
              return <article className={`field-family ${owned ? "is-discovered" : "is-undiscovered"}`} key={creature.id}>
                <header><span>{(creature.elements ?? [creature.element]).map((element) => `${ELEMENT_MARKS[element]} ${ELEMENT_LABELS[element]}`).join(" + ")}</span><b>{owned ? creature.fusion ? `${creature.name} lineage` : creature.name : creature.fusion ? "Unknown fusion" : "Unmet family"}</b></header>
                <div>{forms.map((form, index) => <figure key={form.name} className={stage >= index + 1 ? "is-found" : "is-hidden"}>
                  <img src={form.image} alt={stage >= index + 1 ? form.name : "Undiscovered form"} />
                  <figcaption>{stage >= index + 1 ? form.name : `Form ${index + 1}`}</figcaption>
                </figure>)}</div>
              </article>;
            })}
          </div>
        </div>}

        {tab === "fusion" && <div className="fusion-sanctum">
          <div className="fusion-heading"><span className="fusion-sigil" aria-hidden="true">✦</span><div><h3>Starroot Fusion Sanctuary</h3><p>Choose two original Monchibis in legendary form. They remain safely in your grove while their shared elements awaken a new family.</p></div></div>
          {legendaryParents.length >= 2 ? <>
            <div className="legend-parent-grid">
              {legendaryParents.map((creature) => <button type="button" key={creature.id} className={fusionPair.includes(creature.id) ? "is-selected" : ""} onClick={() => toggleFusionParent(creature.id)}>
                <CreatureArt id={creature.id} progress={game.creatures[creature.id]} />
                <span><b>{getCreatureForm(creature.id, game.creatures[creature.id]).name}</b><small>{ELEMENT_MARKS[creature.element]} {ELEMENT_LABELS[creature.element]}</small></span>
              </button>)}
            </div>
            <div className={`fusion-preview ${previewFusion ? "is-ready" : ""}`}>
              {fusionPair.map((id) => <img key={id} src={getCreatureForm(id, game.creatures[id]).image} alt={getCreatureForm(id, game.creatures[id]).name} />)}
              <span aria-hidden="true">✦</span>
              {previewFusion ? <div><img src={previewFusion.image} alt={previewFusion.name} /><b>{game.owned.includes(previewFusion.id) ? `${previewFusion.name} discovered` : `${previewFusion.name} is waiting`}</b><small>{ELEMENT_LABELS[previewFusion.elements![0]]} + {ELEMENT_LABELS[previewFusion.elements![1]]}</small></div> : <p>Select two legends to reveal their fusion family.</p>}
            </div>
            <button className="primary-button fusion-button" type="button" disabled={!previewFusion || game.owned.includes(previewFusion.id)} onClick={() => {
              if (fusionPair.length === 2) {
                onFuse(fusionPair[0], fusionPair[1]);
                setFusionPair([]);
              }
            }}>{previewFusion && game.owned.includes(previewFusion.id) ? "Lineage already discovered" : "Awaken new life · Free"}</button>
            <p className="fusion-reward">First discovery reward: +500 Trainer XP and +100 Sunseeds. Fusion Monchibis evolve at levels 3, 6, and 10.</p>
          </> : <div className="fusion-locked"><b>The sanctuary is listening.</b><p>You need two different original Monchibis at form four. Keep them on your team so battles help them grow.</p><span>{legendaryParents.length} of 2 legends ready</span></div>}
        </div>}
        <div className="modal-actions"><button className="primary-button" type="button" onClick={onClose}>Done</button></div>
      </section>
    </div>
  );
}

function EvolutionDialog({ event, onClose }: { event: EvolutionEvent; onClose: () => void }) {
  const creature = getCreature(event.id);
  const form = getCreatureForm(event.id, { stage: event.stage });
  const previous = getCreatureForm(event.id, { stage: event.stage - 1 });
  const bonus = { 2: 180, 3: 260, 4: 420 }[event.stage] ?? 180;
  return (
    <div className="modal-backdrop evolution-backdrop">
      <section className="modal-card evolution-modal" role="dialog" aria-modal="true" aria-labelledby="evolution-title">
        <div className="evolution-rays" aria-hidden="true" />
        <p className="chapter-label">A new form awakens</p>
        <h2 id="evolution-title">{previous.name} evolved into {form.name}!</h2>
        <div className="evolution-hero">
          <img src={form.image} alt={`${form.name}, form ${event.stage} ${ELEMENT_LABELS[creature.element]} Monchibi`} />
        </div>
        <p>Your bond granted <b>+{bonus} Trainer XP</b>. {form.name} now deals more calming power in every battle.</p>
        <button className="primary-button" type="button" onClick={onClose}>Welcome, {form.name}</button>
      </section>
    </div>
  );
}
