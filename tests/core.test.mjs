import test from 'node:test';
import assert from 'node:assert/strict';
import { createRng, calculateFateOdds } from '../src/core/rng.js';
import { createNewRun, applyAlignment, addAffection } from '../src/core/run-state.js';
import { resolveBondChoice, resolveEnding } from '../src/core/narrative.js';
import { createEnemyInstance } from '../src/data/enemies.js';
import { initBattle, playCard, endPlayerTurn, invokeHeroineAssist } from '../src/battle/engine.js';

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

test('bishoujo heroine affection, bond dialogues, and true endings work cleanly', () => {
  const rng = createRng('BOND-TEST');
  const run = createNewRun('vanguard', 'BOND-TEST', rng, {
    originId: 'fallen_bastard'
  });
  assert.equal(run.affection.seraphina, 2);

  const bondRes = resolveBondChoice(run, 'seraphina', 1, 0);
  assert.equal(bondRes.ok, true);
  assert.equal(run.affection.seraphina, 4);

  addAffection(run, 'seraphina', 1);
  assert.equal(run.affection.seraphina, 5);

  const ending = resolveEnding(run);
  assert.equal(ending.id, 'heroine_seraphina');
});

test('tactical battle loop and Heroine Assist execute cleanly', () => {
  const rng = createRng('BATTLE-TEST');
  const run = createNewRun('vanguard', 'BATTLE-TEST', rng);
  const enemy = createEnemyInstance('ash_hound');
  const battle = initBattle(rng, run, enemy);

  const assistRes = invokeHeroineAssist(rng, battle, run, 'seraphina');
  assert.equal(assistRes.ok, true);
  assert.ok(battle.player.block >= 22);

  const playableIdx = battle.hand.findIndex((c) => c.cost <= battle.player.ap);
  assert.notEqual(playableIdx, -1);
  assert.equal(playCard(rng, battle, run, playableIdx).ok, true);

  endPlayerTurn(rng, battle, run);
  assert.equal(battle.turns, 2);
});

test('3-axis covenant alignment resolves fallback endings when no heroine is Lv.5', () => {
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
