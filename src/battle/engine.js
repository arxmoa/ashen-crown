import { rollFateDice, calculateFateOdds } from '../core/rng.js';
import { getCard } from '../data/cards.js';
import { getHeroine } from '../data/heroines.js';
import { applyAlignment, nextUid } from '../core/run-state.js';

function drawCards(rng, battle, count) {
  for (let i = 0; i < count; i++) {
    if (battle.drawPile.length === 0) {
      if (battle.discardPile.length === 0) break;
      battle.drawPile = rng.shuffle(battle.discardPile);
      battle.discardPile = [];
    }
    if (battle.hand.length >= 8) break;
    const card = battle.drawPile.pop();
    if (card) battle.hand.push(card);
  }
}

export function getBattleOdds(battle, state) {
  const relicCrit =
    (state.relics.includes('volt_astrolabe') ? 12 : 0) +
    (state.relics.includes('loaded_bone_die') ? 10 : 0);
  return calculateFateOdds(
    battle.player.fateDice,
    battle.player.tempCritBoost,
    relicCrit
  );
}

export function previewCardEffect(battle, state, card) {
  const odds = getBattleOdds(battle, state);
  const sunCount = battle.player.fateDice.filter((d) => d.rune === 'SUN').length;
  const moonCount = battle.player.fateDice.filter((d) => d.rune === 'MOON').length;

  let estDamage = 0;
  if (typeof card.damage === 'number') {
    let base = card.damage + battle.player.strength;
    if (card.scaleWithDiceSum) base += odds.sum;
    if (card.bonusPerSunDie) base += sunCount * card.bonusPerSunDie;
    if (card.executeBonus && battle.enemy.hp <= battle.enemy.maxHp * 0.5) {
      base += card.executeBonus;
    }
    if (battle.turns === 1 && state.relics.includes('ronin_fang')) {
      base += 4;
    }
    if (
      odds.resonanceLabel === '삼위일체 균형' &&
      state.relics.includes('chaos_prism')
    ) {
      base += 6;
    }
    if (battle.enemy.vulnerable > 0) {
      base = Math.round(base * 1.35);
    }
    const hits = card.hits || 1;
    estDamage = Math.round(base * odds.expectedValueFactor) * hits;
  }

  let estBlock = 0;
  if (typeof card.block === 'number') {
    estBlock = card.block;
    if (card.bonusBlockPerMoonDie) {
      estBlock += moonCount * card.bonusBlockPerMoonDie;
    }
    if (state.classId === 'vanguard') {
      estBlock = Math.round(estBlock * (1 + sunCount * 0.15));
    }
    if (state.relics.includes('order_scales')) {
      estBlock += state.covenant.order;
    }
  }

  return { estDamage, estBlock, odds };
}

export function initBattle(rng, state, enemy) {
  const drawPile = rng.shuffle(state.deck.map((c) => ({ ...c })));
  const startBlock = state.relics.includes('aegis_crest') ? 8 : 0;
  const startAp = state.ap + (state.relics.includes('abyss_crown_shard') ? 1 : 0);

  if (state.relics.includes('abyss_crown_shard')) {
    state.hp = Math.max(1, state.hp - 4);
  }

  const ascHpScale = 1 + (state.ascension || 0) * 0.1 + (state.modifier === 'fate_overload' ? 0.2 : 0);
  const scaledEnemy = {
    ...enemy,
    maxHp: Math.round(enemy.maxHp * ascHpScale),
    hp: Math.round(enemy.maxHp * ascHpScale),
    strength: enemy.strength + ((state.ascension || 0) >= 4 ? 1 : 0)
  };

  const battle = {
    status: 'ongoing',
    turns: 1,
    lastFx: scaledEnemy.introQuote || '',
    player: {
      block: startBlock,
      ap: startAp,
      maxAp: startAp,
      strength: 0,
      tempCritBoost: 0,
      fateDice: rollFateDice(rng),
      lockedIndices: [],
      gambitUsedThisTurn: false,
      assistUsed: false
    },
    enemy: scaledEnemy,
    drawPile,
    hand: [],
    discardPile: [],
    logs: [`결투 개시: [${scaledEnemy.name}] — ${scaledEnemy.introQuote || '승부를 겨룹니다!'}`]
  };

  const initialDraw = 5 + (state.relics.includes('chronicle_quill') ? 1 : 0);
  drawCards(rng, battle, initialDraw);
  return battle;
}

export function toggleLockDie(battle, dieIndex) {
  if (dieIndex < 0 || dieIndex > 2) return;
  const idx = battle.player.lockedIndices.indexOf(dieIndex);
  if (idx !== -1) {
    battle.player.lockedIndices.splice(idx, 1);
  } else if (battle.player.lockedIndices.length < 2) {
    battle.player.lockedIndices.push(dieIndex);
  }
}

export function executeFateGambit(rng, battle, state) {
  if (battle.status !== 'ongoing') return { ok: false };
  const isFreeOverload = state.modifier === 'fate_overload';
  if (!isFreeOverload && state.gambitTokens <= 0) {
    battle.logs.unshift('갬빗 토큰이 부족합니다.');
    return { ok: false };
  }
  if (battle.player.gambitUsedThisTurn) {
    battle.logs.unshift('이번 턴에는 이미 운명 갬빗을 발동했습니다.');
    return { ok: false };
  }

  const odds = getBattleOdds(battle, state);
  if (!isFreeOverload) {
    state.gambitTokens -= 1;
  }
  state.stats.gambitsAttempted += 1;
  battle.player.gambitUsedThisTurn = true;
  battle.player.fateDice = rollFateDice(
    rng,
    battle.player.lockedIndices,
    battle.player.fateDice
  );

  const won = rng.chance(odds.gambitSuccessProb);
  if (won) {
    state.stats.gambitsWon += 1;
    battle.player.tempCritBoost += 25;
    battle.player.strength += 1;
    if (state.classId === 'arcanist' || state.relics.includes('volt_astrolabe')) {
      battle.player.ap += 1;
      drawCards(rng, battle, 1);
    }
    const msg = `🎲 [운명 갬빗 성공! (${Math.round(odds.gambitSuccessProb * 100)}%)] 치명타율 +25%, 힘 +1!`;
    battle.lastFx = msg;
    battle.logs.unshift(msg);
    return { ok: true, won: true };
  } else {
    state.hp = Math.max(1, state.hp - 4);
    const msg = `💥 [갬빗 역풍! (${Math.round(odds.backlashProb * 100)}%)] 에테르 반동으로 체력 4 피해!`;
    battle.lastFx = msg;
    battle.logs.unshift(msg);
    return { ok: true, won: false };
  }
}

export function invokeHeroineAssist(rng, battle, state, heroineId) {
  if (battle.status !== 'ongoing' || battle.player.assistUsed) return { ok: false };
  const aff = (state.affection && state.affection[heroineId]) || 0;
  if (aff < 2) return { ok: false };

  const h = getHeroine(heroineId);
  battle.player.assistUsed = true;

  if (heroineId === 'seraphina') {
    battle.player.block += 14;
    state.hp = Math.min(state.maxHp, state.hp + 5);
    battle.lastFx = `💖 [${h.name}: ${h.assistName}] 「제가 지켜드릴게요!」 방어도 +14 & 체력 +5!`;
  } else if (heroineId === 'lilithbelle') {
    battle.player.fateDice = rollFateDice(rng, battle.player.lockedIndices, battle.player.fateDice);
    battle.player.ap += 1;
    drawCards(rng, battle, 2);
    battle.lastFx = `💖 [${h.name}: ${h.assistName}] 「별빛의 축복이야!」 주사위 재굴림 + AP +1 + 2드로우!`;
  } else if (heroineId === 'ayame') {
    battle.enemy.hp = Math.max(0, battle.enemy.hp - 18);
    battle.enemy.poison += 4;
    battle.lastFx = `💖 [${h.name}: ${h.assistName}] 「빈틈을 포착했습니다.」 방어 무시 18 피해 & 중독 4!`;
  } else if (heroineId === 'claire') {
    state.hp = Math.min(state.maxHp, state.hp + 12);
    battle.player.block += 8;
    battle.lastFx = `💖 [${h.name}: ${h.assistName}] 「신께서 당신을 보우하시길♡」 체력 +12 & 방어도 +8!`;
  } else if (heroineId === 'noctis') {
    state.gold += 20;
    battle.player.strength += 2;
    battle.player.block += 8;
    battle.lastFx = `💖 [${h.name}: ${h.assistName}] 「특제 비약 서비스야~」 금화 +20G, 힘 +2, 방어 +8!`;
  } else if (heroineId === 'isolde') {
    battle.enemy.vulnerable += 2;
    battle.enemy.hp = Math.max(0, battle.enemy.hp - 14);
    battle.player.block += 8;
    battle.lastFx = `💖 [${h.name}: ${h.assistName}] 「짐의 이름으로 명하노라!」 14 피해, 취약 2턴, 방어 +8!`;
  }

  battle.logs.unshift(battle.lastFx);

  if (battle.enemy.hp <= 0) {
    battle.status = 'victory';
    state.stats.battlesWon += 1;
    state.gold += battle.enemy.goldReward;
  }
  return { ok: true };
}

export function playCard(rng, battle, state, handIndex) {
  if (battle.status !== 'ongoing') return { ok: false };
  const card = battle.hand[handIndex];
  if (!card || card.unplayable) return { ok: false };
  if (battle.player.ap < card.cost) {
    battle.logs.unshift('행동력(AP)이 부족합니다.');
    return { ok: false };
  }

  battle.player.ap -= card.cost;
  battle.hand.splice(handIndex, 1);

  if (card.covenant) {
    applyAlignment(state, card.covenant);
  }
  if (typeof card.selfDamage === 'number') {
    state.hp = Math.max(1, state.hp - card.selfDamage);
  }
  if (typeof card.apGain === 'number') {
    battle.player.ap += card.apGain;
  }
  if (typeof card.gambitToken === 'number') {
    state.gambitTokens = Math.min(state.maxGambitTokens, state.gambitTokens + card.gambitToken);
  }
  if (typeof card.critBoost === 'number') {
    battle.player.tempCritBoost += card.critBoost;
  }
  if (typeof card.strength === 'number') {
    battle.player.strength += card.strength;
  }
  if (typeof card.poison === 'number') {
    battle.enemy.poison += card.poison;
    battle.logs.unshift(`🧪 [${card.name}] 적에게 중독 ${card.poison} 부여.`);
  }
  if (typeof card.vulnerable === 'number') {
    battle.enemy.vulnerable += card.vulnerable;
  }
  if (typeof card.heal === 'number') {
    state.hp = Math.min(state.maxHp, state.hp + card.heal);
  }
  if (card.rerollAllDice) {
    battle.player.fateDice = rollFateDice(
      rng,
      battle.player.lockedIndices,
      battle.player.fateDice
    );
    battle.logs.unshift('⏳ 시간 역행으로 운명 주사위를 재굴림했습니다.');
  }

  const { estBlock, odds } = previewCardEffect(battle, state, card);
  if (estBlock > 0) {
    battle.player.block += estBlock;
    const msg = `🛡️ [${card.name}] 방어도 +${estBlock} 획득.`;
    battle.lastFx = msg;
    battle.logs.unshift(msg);
  }

  let critTriggered = false;
  if (typeof card.damage === 'number') {
    const sunCount = battle.player.fateDice.filter((d) => d.rune === 'SUN').length;
    let base = card.damage + battle.player.strength;
    if (card.scaleWithDiceSum) base += odds.sum;
    if (card.bonusPerSunDie) base += sunCount * card.bonusPerSunDie;
    if (card.randomBonusMax) base += rng.int(0, card.randomBonusMax);
    if (card.executeBonus && battle.enemy.hp <= battle.enemy.maxHp * 0.5) {
      base += card.executeBonus;
    }
    if (battle.turns === 1 && state.relics.includes('ronin_fang')) {
      base += 4;
    }
    if (
      odds.resonanceLabel === '삼위일체 균형' &&
      state.relics.includes('chaos_prism')
    ) {
      base += 6;
    }
    if (battle.enemy.vulnerable > 0) {
      base = Math.round(base * 1.35);
    }

    const hits = card.hits || 1;
    const critMult = state.relics.includes('ember_heart') ? 1.85 : 1.5;
    let totalDealt = 0;

    for (let h = 0; h < hits; h++) {
      const isCrit = rng.chance(odds.critChance / 100);
      if (isCrit) {
        critTriggered = true;
        state.stats.critsLanded += 1;
        if (state.classId === 'shadowblade' || state.relics.includes('ronin_fang')) {
          battle.enemy.poison += 3;
        }
      }
      const dmg = Math.max(
        1,
        Math.round(base * odds.resonanceMultiplier * (isCrit ? critMult : 1.0))
      );
      let rem = dmg;
      if (battle.enemy.block > 0) {
        const absorbed = Math.min(battle.enemy.block, rem);
        battle.enemy.block -= absorbed;
        rem -= absorbed;
      }
      battle.enemy.hp = Math.max(0, battle.enemy.hp - rem);
      totalDealt += dmg;
    }

    const msg = `⚔️ [${card.name}] ${totalDealt} 피해${critTriggered ? ' ★치명타!' : ''} (공명 ×${odds.resonanceMultiplier})`;
    battle.lastFx = msg;
    battle.logs.unshift(msg);
  }

  if (typeof card.draw === 'number') {
    drawCards(rng, battle, card.draw);
  }

  battle.discardPile.push(card);

  if (battle.enemy.hp <= 0) {
    battle.status = 'victory';
    state.stats.battlesWon += 1;
    if (battle.enemy.tier === 'elite') state.stats.elitesSlain += 1;
    state.gold += battle.enemy.goldReward;
    if (state.relics.includes('ashen_chalice')) {
      state.hp = Math.min(state.maxHp, state.hp + 6);
    }
    battle.logs.unshift(`🏆 결투 승리! 금화 +${battle.enemy.goldReward}G 획득.`);
  }

  return { ok: true, critTriggered };
}

export function endPlayerTurn(rng, battle, state) {
  if (battle.status !== 'ongoing') return;

  for (const card of battle.hand) {
    if (card.type === 'curse') {
      state.hp = Math.max(0, state.hp - 2);
      battle.logs.unshift(`💀 [${card.name}]의 저주로 체력 2를 잃었습니다.`);
    }
  }
  battle.discardPile.push(...battle.hand);
  battle.hand = [];

  if (state.hp <= 0) {
    battle.status = 'defeat';
    return;
  }

  if (battle.enemy.poison > 0) {
    battle.enemy.hp = Math.max(0, battle.enemy.hp - battle.enemy.poison);
    battle.logs.unshift(`🧪 중독 피해로 [${battle.enemy.name}]에게 ${battle.enemy.poison} 피해.`);
    battle.enemy.poison = Math.max(0, battle.enemy.poison - 1);
    if (battle.enemy.hp <= 0) {
      battle.status = 'victory';
      state.stats.battlesWon += 1;
      state.gold += battle.enemy.goldReward;
      return;
    }
  }

  battle.enemy.block = 0;
  const intent = battle.enemy.intents[battle.enemy.intentIndex % battle.enemy.intents.length];
  if (intent.type === 'attack' || intent.type === 'heavy') {
    const rawDmg = intent.value + battle.enemy.strength;
    const blocked = Math.min(battle.player.block, rawDmg);
    const unblocked = rawDmg - blocked;
    battle.player.block -= blocked;
    state.hp = Math.max(0, state.hp - unblocked);
    const msg = `🔥 [${battle.enemy.name}]의 ${intent.label} → 방어 ${blocked}, 실피해 ${unblocked}!`;
    battle.lastFx = msg;
    battle.logs.unshift(msg);
  } else if (intent.type === 'defend') {
    battle.enemy.block += intent.value;
    if (battle.enemy.id === 'warden_of_cinders') {
      battle.enemy.strength += 1;
    }
    battle.logs.unshift(`🛡️ [${battle.enemy.name}] ${intent.label}`);
  } else if (intent.type === 'buff') {
    battle.enemy.strength += intent.value;
    if (battle.enemy.id === 'ashen_monarch') battle.enemy.block += 10;
    battle.logs.unshift(`⚡ [${battle.enemy.name}] ${intent.label}`);
  } else if (intent.type === 'curse') {
    battle.discardPile.push({ uid: nextUid('curse'), ...getCard('curse_ash'), upgraded: false });
    if (battle.enemy.id === 'archbishop_velen') battle.enemy.strength += 2;
    if (battle.enemy.id === 'abyss_herald') battle.enemy.block += 12;
    battle.logs.unshift(`🌑 [${battle.enemy.name}] ${intent.label}`);
  }

  if (state.hp <= 0) {
    battle.status = 'defeat';
    return;
  }

  if (battle.enemy.vulnerable > 0) battle.enemy.vulnerable -= 1;
  battle.enemy.intentIndex += 1;
  battle.turns += 1;
  battle.player.block = state.relics.includes('aegis_crest') ? 4 : 0;
  battle.player.ap = battle.player.maxAp;
  battle.player.tempCritBoost = 0;
  battle.player.gambitUsedThisTurn = false;
  battle.player.fateDice = rollFateDice(
    rng,
    battle.player.lockedIndices,
    battle.player.fateDice
  );
  drawCards(rng, battle, 5);
}
