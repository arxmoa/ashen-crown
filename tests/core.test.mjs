import test from 'node:test';
import assert from 'node:assert/strict';
import { createRng, rollFateDice, calculateFateOdds } from '../src/core/rng.js';
import { createNewRun, applyAlignment } from '../src/core/run-state.js';
import { resolveEnding } from '../src/core/narrative.js';
import { createEnemyInstance } from '../src/data/enemies.js';
import { initBattle, playCard, endPlayerTurn } from '../src/battle/engine.js';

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

test('tactical battle loop executes card plays and enemy turns cleanly', () => {
  const rng = createRng('BATTLE-TEST');
  const run = createNewRun('vanguard', 'BATTLE-TEST', rng);
  const enemy = createEnemyInstance('ash_hound');
  const battle = initBattle(rng, run, enemy);

  assert.equal(battle.hand.length, 5);
  const playableIdx = battle.hand.findIndex((c) => c.cost <= battle.player.ap);
  assert.notEqual(playableIdx, -1);

  const res = playCard(rng, battle, run, playableIdx);
  assert.equal(res.ok, true);

  endPlayerTurn(rng, battle, run);
  assert.equal(battle.turns, 2);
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
