import { getClassById } from '../data/classes.js';
import { getOriginById } from '../data/origins.js';
import { getCard } from '../data/cards.js';
import { getRandomRelics } from '../data/relics.js';

let uidCounter = 1;
export function nextUid(prefix = 'c') {
  uidCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${uidCounter}`;
}

export const RUN_MODIFIERS = {
  standard: {
    id: 'standard',
    name: '표준 연대기',
    desc: '균형 잡힌 기본 규칙으로 발렌티아의 소녀들과 여정을 떠납니다.'
  },
  golden_age: {
    id: 'golden_age',
    name: '풍요의 시대 (자유 덱빌딩)',
    desc: '시작 금화 +110G 및 녹티스의 암시장 모든 품목 25% 할인.'
  },
  fate_overload: {
    id: 'fate_overload',
    name: '운명 폭주 (하이리스크 주사위)',
    desc: '매 턴 갬빗 토큰을 소모하지 않는 무료 운명 갬빗 1회 허용 (적 체력 +20%).'
  },
  abyssal_trial: {
    id: 'abyssal_trial',
    name: '심연의 시련 (성물 폭주)',
    desc: '무작위 희귀 성물 1개를 추가로 지니고 시작하지만 저주 카드 1장이 포함됩니다.'
  }
};

export function createNewRun(classId, seed, rng, options = {}) {
  const cls = getClassById(classId);
  const origin = getOriginById(options.originId || 'fallen_bastard');
  const ascension = Math.max(0, Math.min(5, Number(options.ascension || 0)));
  const modifier = RUN_MODIFIERS[options.modifier] ? options.modifier : 'standard';

  const deck = cls.starterDeck.map((cardId) => ({
    uid: nextUid('card'),
    ...getCard(cardId),
    upgraded: false
  }));

  if (modifier === 'abyssal_trial') {
    deck.push({ uid: nextUid('curse'), ...getCard('curse_ash'), upgraded: false });
  }

  const relics = [cls.startingRelic];
  if (origin.extraRelic && !relics.includes(origin.extraRelic)) {
    relics.push(origin.extraRelic);
  }
  if (modifier === 'abyssal_trial' && rng) {
    const extra = getRandomRelics(rng, relics, 1);
    if (extra.length > 0) relics.push(extra[0].id);
  }

  const hasLoadedDie = relics.includes('loaded_bone_die');
  const baseMaxHp = cls.maxHp + (origin.hpBonus || 0) - (ascension >= 3 ? 6 : 0);
  const startGold =
    65 +
    (origin.goldBonus || 0) +
    (modifier === 'golden_age' ? 110 : 0);

  const covenant = {
    order: origin.covenant?.order || 0,
    chaos: origin.covenant?.chaos || 0,
    abyss: origin.covenant?.abyss || 0
  };

  // Protagonist heroine starts at Affection 2 (Assist ready!), companions start at 1
  const affection = {
    seraphina: cls.heroineId === 'seraphina' ? 2 : 1,
    lilithbelle: cls.heroineId === 'lilithbelle' ? 2 : 1,
    ayame: cls.heroineId === 'ayame' ? 2 : 1,
    claire: 1,
    noctis: 1,
    isolde: 1
  };

  return {
    version: '3.0.0',
    seed: String(seed || 'CROWN-2026'),
    classId: cls.id,
    heroineId: cls.heroineId,
    className: cls.name,
    originId: origin.id,
    originName: origin.name,
    ascension,
    modifier,
    storyFlags: [origin.flag],
    seenEventIds: [],
    completedBondScenes: [],
    act: 1,
    chapterTurn: 1,
    maxTurnsPerAct: 6,
    hp: baseMaxHp,
    maxHp: baseMaxHp,
    ap: cls.ap,
    gold: startGold,
    gambitTokens: cls.gambitTokens + (origin.gambitBonus || 0) + (hasLoadedDie ? 1 : 0),
    maxGambitTokens: 4 + (hasLoadedDie ? 1 : 0),
    deck,
    relics,
    covenant,
    affection,
    chronicleLog: [
      `[서막] [${origin.name}] 출신의 지휘관과 파트너 ${cls.name}이(가) 발렌티아의 여정을 시작했습니다.`
    ],
    stats: {
      battlesWon: 0,
      elitesSlain: 0,
      gambitsAttempted: 0,
      gambitsWon: 0,
      critsLanded: 0
    }
  };
}

export function applyAlignment(state, deltas = {}) {
  if (!deltas) return;
  if (typeof deltas.order === 'number') state.covenant.order += deltas.order;
  if (typeof deltas.chaos === 'number') state.covenant.chaos += deltas.chaos;
  if (typeof deltas.abyss === 'number') state.covenant.abyss += deltas.abyss;
}

export function addAffection(state, heroineId, amount = 1) {
  if (!state.affection || !heroineId) return;
  const current = state.affection[heroineId] || 0;
  state.affection[heroineId] = Math.max(0, Math.min(5, current + amount));
}

export function addCardToDeck(state, cardId) {
  const card = getCard(cardId);
  state.deck.push({
    uid: nextUid('card'),
    ...card,
    upgraded: false
  });
}

export function removeCardFromDeck(state, uid) {
  const idx = state.deck.findIndex((c) => c.uid === uid);
  if (idx !== -1 && state.deck.length > 5) {
    state.deck.splice(idx, 1);
    return true;
  }
  return false;
}

export function upgradeCardInDeck(state, uid) {
  const card = state.deck.find((c) => c.uid === uid);
  if (!card || card.upgraded || card.type === 'curse') return false;
  card.upgraded = true;
  card.name = `${card.name}+`;
  if (typeof card.damage === 'number') card.damage += 3;
  if (typeof card.block === 'number') card.block += 3;
  if (typeof card.poison === 'number') card.poison += 2;
  if (typeof card.critBoost === 'number') card.critBoost += 8;
  return true;
}

export function addRelic(state, relicId) {
  if (!state.relics.includes(relicId)) {
    state.relics.push(relicId);
    if (relicId === 'loaded_bone_die') {
      state.maxGambitTokens += 1;
      state.gambitTokens = Math.min(state.maxGambitTokens, state.gambitTokens + 1);
    }
  }
}
