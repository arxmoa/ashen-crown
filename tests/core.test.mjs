import test from 'node:test';
import assert from 'node:assert/strict';
import { createRng, calculateFateOdds } from '../src/core/rng.js';
import { createNewRun, applyAlignment, addAffection } from '../src/core/run-state.js';
import { getNextBondScene, resolveBondChoice, resolveEnding } from '../src/core/narrative.js';
import { getHeroine, getHeroineAffectionReaction } from '../data/heroines.js';
import { createEnemyInstance } from '../data/enemies.js';
import { initBattle, playCard, endPlayerTurn, invokeHeroineAssist } from '../battle/engine.js';
import { renderBishoujoSvg } from '../ui/artwork.js';

test('deterministic RNG produces identical sequences for identical seeds', () => {
  const r1 = createRng('ASHEN-SEED-42');
  const r2 = createRng('ASHEN-SEED-42');
  assert.equal(r1.int(1, 100), r2.int(1, 100));
  assert.equal(r1.next(), r2.next());
});

test('heroine affection reactions scale across levels 1 to 5 with distinct lines and expressions', () => {
  const lv1 = getHeroineAffectionReaction('seraphina', 1);
  const lv3 = getHeroineAffectionReaction('seraphina', 3);
  const lv5 = getHeroineAffectionReaction('seraphina', 5);
  assert.equal(lv1.expression, 'neutral');
  assert.equal(lv3.expression, 'blush');
  assert.equal(lv5.expression, 'awakened');
  assert.notEqual(lv1.greeting, lv3.greeting);
  assert.notEqual(lv3.monologue, lv5.monologue);
});

test('bishoujo visual novel SVG portrait renders breathing & hair sway layers', () => {
  const svg = renderBishoujoSvg('seraphina', 'smile');
  assert.ok(svg.includes('vn-breath'));
  assert.ok(svg.includes('vn-hair-sway'));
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

test('3-stage bond scenes, affection, and heroine true endings work cleanly', () => {
  const rng = createRng('BOND-3STAGE-TEST');
  const run = createNewRun('vanguard', 'BOND-3STAGE-TEST', rng, {
    originId: 'fallen_bastard'
  });
  const heroine = getHeroine('seraphina');
  assert.equal(heroine.bondScenes.length, 3);

  const s1 = getNextBondScene(run, 'seraphina');
  assert.equal(s1.stage, 1);
  assert.equal(resolveBondChoice(run, 'seraphina', 1, 0).ok, true);

  const s2 = getNextBondScene(run, 'seraphina');
  assert.equal(s2.stage, 2);
  assert.equal(resolveBondChoice(run, 'seraphina', 2, 0).ok, true);

  const s3 = getNextBondScene(run, 'seraphina');
  assert.equal(s3.stage, 3);
  assert.equal(resolveBondChoice(run, 'seraphina', 3, 0).ok, true);

  assert.equal(getNextBondScene(run, 'seraphina'), null);
  addAffection(run, 'seraphina', 5);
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
