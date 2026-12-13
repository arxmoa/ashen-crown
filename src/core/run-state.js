import { getClassById } from '../data/classes.js';
import { getCard } from '../data/cards.js';
import { generateActMap } from './map-gen.js';

let uidCounter = 1;
export function nextUid(prefix = 'c') {
  uidCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${uidCounter}`;
}

export function createNewRun(classId, seed, rng) {
  const cls = getClassById(classId);
  const deck = cls.starterDeck.map((cardId) => ({
    uid: nextUid('card'),
    ...getCard(cardId),
    upgraded: false
  }));

  const hasLoadedDie = cls.startingRelic === 'loaded_bone_die';
  return {
    version: '1.0.0',
    seed: String(seed || 'ASHEN-1000'),
    classId: cls.id,
    className: cls.name,
    act: 1,
    floor: 0,
    currentNodeId: null,
    visitedNodeIds: [],
    map: generateActMap(rng, 1),
    hp: cls.maxHp,
    maxHp: cls.maxHp,
    ap: cls.ap,
    gold: 60,
    gambitTokens: cls.gambitTokens + (hasLoadedDie ? 1 : 0),
    maxGambitTokens: 4 + (hasLoadedDie ? 1 : 0),
    deck,
    relics: [cls.startingRelic],
    covenant: {
      order: 0,
      chaos: 0,
      abyss: 0
    },
    chronicleLog: [
      `[서막] ${cls.name}의 깃발 아래 발렌티아의 잿빛 변경에 발을 디뎠습니다.`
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
