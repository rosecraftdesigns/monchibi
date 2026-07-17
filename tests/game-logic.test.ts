import assert from "node:assert/strict";
import test from "node:test";
import {
  ADVANCED_FORMS,
  ALL_CREATURES,
  CAPTURE_THRESHOLDS,
  CREATURES,
  FUSION_CREATURES,
  createInitialGame,
  fuseLegendaryPair,
  fusionIdForElements,
  getAutoDamage,
  getHomebaseTier,
  migrateGame,
  resolveStrike,
} from "../app/page";

function startedGame() {
  const game = createInitialGame();
  game.started = true;
  game.activeTeam = ["cindlet", "ripplet"];
  game.owned = ["cindlet", "ripplet"];
  game.enemyId = "spriggle";
  game.enemyHp = 405;
  game.enemyMaxHp = 405;
  return game;
}

test("defines fifteen four-form families across five elements", () => {
  assert.equal(CREATURES.length, 15);
  assert.deepEqual(
    new Set(CREATURES.map((creature) => creature.element)).size,
    5,
  );
  assert.equal(new Set(CREATURES.map((creature) => creature.id)).size, 15);
  assert.equal(new Set(CREATURES.map((creature) => creature.evolution)).size, 15);
  assert.equal(Object.keys(ADVANCED_FORMS).length, 30);
  assert.equal(new Set(Object.values(ADVANCED_FORMS).flat().map((form) => form.name)).size, 60);
  assert.equal(new Set(Object.values(ADVANCED_FORMS).flat().map((form) => form.image)).size, 60);
  assert.equal(CAPTURE_THRESHOLDS.length, 13);
  assert.deepEqual(CAPTURE_THRESHOLDS.slice(0, 3), [650, 1650, 3000]);
  assert.ok(CAPTURE_THRESHOLDS.every((value, index) => index === 0 || value > CAPTURE_THRESHOLDS[index - 1]));
});

test("migrates existing version-one saves without losing progress", () => {
  const oldSave = startedGame();
  oldSave.version = 1;
  oldSave.sunseeds = 777;
  oldSave.creatures = {
    cindlet: { ...oldSave.creatures.cindlet, level: 4, evolved: true },
    ripplet: oldSave.creatures.ripplet,
    spriggle: oldSave.creatures.spriggle,
    zephyroo: oldSave.creatures.zephyroo,
    glimbolt: oldSave.creatures.glimbolt,
  };

  const migrated = migrateGame(oldSave);
  assert.ok(migrated);
  assert.equal(migrated.version, 4);
  assert.equal(migrated.sunseeds, 777);
  assert.equal(migrated.creatures.cindlet.level, 4);
  assert.equal(migrated.creatures.cindlet.stage, 2);
  assert.equal(migrated.creatures.solpup.level, 1);
  assert.equal(migrated.creatures["fusion-flame-tide"].level, 1);
});

test("defines fifteen distinct fusion families with sixty life stages", () => {
  assert.equal(FUSION_CREATURES.length, 15);
  assert.equal(ALL_CREATURES.length, 30);
  assert.equal(new Set(FUSION_CREATURES.map((creature) => creature.id)).size, 15);
  assert.equal(new Set(FUSION_CREATURES.flatMap((creature) => [creature.image, creature.evolvedImage, ...ADVANCED_FORMS[creature.id].map((form) => form.image)])).size, 60);
  assert.equal(fusionIdForElements("tide", "flame"), "fusion-flame-tide");
  assert.equal(fusionIdForElements("spark", "spark"), "fusion-spark-spark");
});

test("two legendary parents awaken a non-destructive fusion child", () => {
  const game = startedGame();
  game.creatures.cindlet = { ...game.creatures.cindlet, level: 10, stage: 4, evolved: true };
  game.creatures.ripplet = { ...game.creatures.ripplet, level: 10, stage: 4, evolved: true };
  const fused = fuseLegendaryPair(game, "cindlet", "ripplet");
  assert.deepEqual(fused.owned.slice(0, 2), ["cindlet", "ripplet"]);
  assert.ok(fused.owned.includes("fusion-flame-tide"));
  assert.deepEqual(fused.fusionParents["fusion-flame-tide"], ["cindlet", "ripplet"]);
  assert.equal(fused.trainerXp, 500);
  assert.equal(fused.sunseeds, 140);
  assert.equal(getHomebaseTier(fused), 4);

  const duplicate = fuseLegendaryPair(fused, "cindlet", "ripplet");
  assert.equal(duplicate.owned.filter((id) => id === "fusion-flame-tide").length, 1);
});

test("fusion children can battle and evolve through all four forms", () => {
  let game = startedGame();
  game.owned.push("fusion-flame-tide");
  game.activeTeam = ["fusion-flame-tide", "cindlet"];
  for (let battle = 0; battle < 140; battle += 1) {
    game.enemyHp = 1;
    game = resolveStrike(game, 2).game;
  }
  assert.equal(game.creatures["fusion-flame-tide"].stage, 4);
});

test("automatic attacks advance battle without player input", () => {
  const game = startedGame();
  const damage = getAutoDamage(game);
  assert.ok(damage > 0);
  const result = resolveStrike(game, damage);
  assert.ok(result.game.enemyHp < game.enemyHp);
  assert.equal(result.game.trainerXp, 0);
});

test("cheering deals extra progress and grants capped Trainer XP", () => {
  let game = startedGame();
  game.enemyHp = 10_000;
  game.enemyMaxHp = 10_000;
  for (let index = 0; index < 20; index += 1) {
    game = resolveStrike(game, 1, 2).game;
  }
  assert.equal(game.enemyHp, 9_980);
  assert.equal(game.trainerXp, 30);
  assert.equal(game.cheersThisBattle, 20);
});

test("victories grow both partners through all four forms and award evolution Trainer XP", () => {
  let game = startedGame();
  const stagesSeen = new Set<number>();
  for (let battle = 0; battle < 140; battle += 1) {
    game.enemyHp = 1;
    const result = resolveStrike(game, 2);
    game = result.game;
    if (result.evolvedStage) stagesSeen.add(result.evolvedStage);
  }

  assert.equal(game.wins, 140);
  assert.ok(game.sunseeds > 40);
  assert.ok(game.trainerXp >= CAPTURE_THRESHOLDS[0]);
  assert.equal(game.creatures.cindlet.evolved, true);
  assert.equal(game.creatures.ripplet.evolved, true);
  assert.equal(game.creatures.cindlet.stage, 4);
  assert.equal(game.creatures.ripplet.stage, 4);
  assert.deepEqual([...stagesSeen].sort(), [2, 3, 4]);
});

test("continued active sessions can reach the final capture milestone", () => {
  let game = startedGame();
  for (let battle = 0; battle < 720; battle += 1) {
    game.enemyHp = 10_000;
    game.enemyMaxHp = 10_000;
    for (let cheer = 0; cheer < 15; cheer += 1) {
      game = resolveStrike(game, 1, 2).game;
    }
    game.enemyHp = 1;
    game = resolveStrike(game, 2).game;
  }
  assert.ok(game.trainerXp >= CAPTURE_THRESHOLDS.at(-1)!);
});
