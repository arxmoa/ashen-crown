import test from 'node:test';
import assert from 'node:assert/strict';
import { createRng, calculateFateOdds } from '../src/core/rng.js';
import { createNewRun, applyAlignment } from '../src/core/run-state.js';
import { rerollUpcomingNodes } from '../src/core/map-gen.js';
import { resolveEnding } from '../src/core/narrative.js';
import { createEnemyInstance } from '../src/data/enemies.js';
import { initBattle, playCard, endPlayerTurn, invokeCovenantPower } from '../src/battle/engine.js';

test('deterministic RNG produces identical sequences for identical seeds', () => {
  const r1 = createRng('ASHEN-SEED-42');
  const r2 = createRng('ASHEN-SEED-42');
  assert.equal(r1.int(1, 100), r2.int(1, 100));
  assert.equal(r1.next(), r2.next());
});

test('Fate Dice probability odds compute valid resonance & crit bounds', () => {
  const tripleSun = [
    { value: 5, rune: 'SUN', label: '태양' },
    { value: 5, rune: 'SUN', label: '태양' },
    { value: 5, rune: 'SUN', label: '태양' }
  ];
  const odds = calculateFateOdds(tripleSun, 10, 5);
  assert.equal(odds.sum, 15);
  assert.equal(odds.resonanceMultiplier, 1.85);
  assert.ok(odds.critChance >= 5 && odds.critChance <= 95);
  assert.ok(odds.expectedValueFactor > 1.8);
});

test('origin, ascension, and run modifiers initialize correctly', () => {
  const rng = createRng('ORIGIN-TEST');
  const run = createNewRun('arcanist', 'ORIGIN-TEST', rng, {
    originId: 'exiled_scribe',
    ascension: 2,
    modifier: 'golden_age'
  });
  assert.equal(run.originId, 'exiled_scribe');
  assert.ok(run.storyFlags.includes('heretic_scribe'));
  assert.ok(run.relics.includes('chronicle_quill'));
  assert.equal(run.gold, 170);
});

test('tactical battle loop and Covenant Invocation execute cleanly', () => {
  const rng = createRng('BATTLE-TEST');
  const run = createNewRun('vanguard', 'BATTLE-TEST', rng);
  applyAlignment(run, { order: 3 });
  const enemy = createEnemyInstance('ash_hound');
  const battle = initBattle(rng, run, enemy);

  const invRes = invokeCovenantPower(rng, battle, run, 'order');
  assert.equal(invRes.ok, true);
  assert.ok(battle.player.block >= 24);

  const playableIdx = battle.hand.findIndex((c) => c.cost <= battle.player.ap);
  assert.notEqual(playableIdx, -1);
  assert.equal(playCard(rng, battle, run, playableIdx).ok, true);

  endPlayerTurn(rng, battle, run);
  assert.equal(battle.turns, 2);
});

test('map scouting rerolls upcoming nodes cleanly', () => {
  const rng = createRng('MAP-SCOUT');
  const run = createNewRun('shadowblade', 'MAP-SCOUT', rng);
  assert.equal(rerollUpcomingNodes(rng, run), true);
});

test('3-axis covenant alignment resolves all 4 distinct endings', () => {
  const rng = createRng('ENDING-TEST');
  const run = createNewRun('arcanist', 'ENDING-TEST', rng);

  applyAlignment(run, { order: 6, chaos: 1, abyss: 0 });
  assert.equal(resolveEnding(run).id, 'dawn_coronation');

  run.covenant = { order: 0, chaos: 7, abyss: 1 };
  assert.equal(resolveEnding(run).id, 'wandering_ember');

  run.covenant = { order: 1, chaos: 0, abyss: 6 };
  assert.equal(resolveEnding(run).id, 'abyssal_sovereign');

  run.covenant = { order: 4, chaos: 4, abyss: 3 };
  assert.equal(resolveEnding(run).id, 'rift_sealer');
});
