import { STORY_EVENTS, ENDINGS } from '../data/events.js';
import { getRandomRelics } from '../data/relics.js';
import { applyAlignment, addCardToDeck, addRelic, removeCardFromDeck } from './run-state.js';

export function pickEventForNode(rng, state) {
  const actEvents = STORY_EVENTS.filter((e) => e.act === state.act);
  const pool = actEvents.length > 0 ? actEvents : STORY_EVENTS;
  return rng.pick(pool);
}

export function resolveEventChoice(rng, state, event, choiceIndex) {
  const choice = event.choices[choiceIndex];
  if (!choice) {
    return { ok: false, message: '유효하지 않은 선택입니다.' };
  }
  if (choice.requiresGold && state.gold < choice.requiresGold) {
    return { ok: false, message: `금화가 부족합니다 (필요: ${choice.requiresGold}G).` };
  }

  // Chaos alignment slightly boosts risky event odds
  const chaosBonus = Math.min(0.12, state.covenant.chaos * 0.015);
  const effectiveProb = choice.prob >= 1.0 ? 1.0 : Math.min(0.95, choice.prob + chaosBonus);
  const succeeded = effectiveProb >= 1.0 || rng.chance(effectiveProb);

  applyAlignment(state, choice.covenant);
  const hasQuill = state.relics.includes('chronicle_quill');
  const notes = [];

  if (succeeded) {
    const r = choice.reward || {};
    if (typeof r.gold === 'number') {
      const mult = r.gold > 0 && hasQuill ? 1.25 : 1.0;
      const delta = Math.round(r.gold * mult);
      state.gold = Math.max(0, state.gold + delta);
      notes.push(`금화 ${delta >= 0 ? `+${delta}` : delta}G`);
    }
    if (typeof r.maxHp === 'number') {
      state.maxHp += r.maxHp;
      state.hp = Math.min(state.maxHp, state.hp + r.maxHp);
      notes.push(`최대 체력 +${r.maxHp}`);
    }
    if (typeof r.heal === 'number') {
      state.hp = Math.min(state.maxHp, state.hp + r.heal);
      notes.push(`체력 +${r.heal}`);
    }
    if (typeof r.gambitTokens === 'number') {
      state.gambitTokens = Math.min(state.maxGambitTokens, state.gambitTokens + r.gambitTokens);
      notes.push(`갬빗 토큰 +${r.gambitTokens}`);
    }
    if (r.cardId) {
      addCardToDeck(state, r.cardId);
      notes.push(`신규 카드 획득`);
    }
    if (r.relic) {
      const picked = getRandomRelics(rng, state.relics, 1);
      if (picked.length > 0) {
        addRelic(state, picked[0].id);
        notes.push(`유물 [${picked[0].name}] 획득`);
      } else {
        state.gold += 45;
        notes.push(`유물 대체 금화 +45G`);
      }
    }
    if (r.purgeCard) {
      const removable = state.deck.find((c) => c.type === 'curse') || state.deck[0];
      if (removable && removeCardFromDeck(state, removable.uid)) {
        notes.push(`카드 [${removable.name}] 제거`);
      }
    }

    const summary = `[${event.title}] ${choice.successText}`;
    state.chronicleLog.push(summary);
    return {
      ok: true,
      succeeded: true,
      narrative: choice.successText,
      summary: notes.join(' · ') || '성약의 흐름이 기록되었습니다.'
    };
  } else {
    const p = choice.penalty || {};
    if (typeof p.damage === 'number') {
      state.hp = Math.max(1, state.hp - p.damage);
      notes.push(`체력 -${p.damage}`);
    }
    if (typeof p.gold === 'number') {
      state.gold = Math.max(0, state.gold + p.gold);
      notes.push(`금화 ${p.gold}G`);
    }
    if (p.curseId) {
      addCardToDeck(state, p.curseId);
      notes.push(`저주 카드 추가`);
    }
    const failNarrative = choice.failText || '운명의 주사위가 어긋나 대가를 치렀습니다.';
    state.chronicleLog.push(`[${event.title}] ${failNarrative}`);
    return {
      ok: true,
      succeeded: false,
      narrative: failNarrative,
      summary: notes.join(' · ') || '위기를 간신히 넘겼습니다.'
    };
  }
}

export function resolveEnding(state) {
  const { order, chaos, abyss } = state.covenant;
  const maxVal = Math.max(order, chaos, abyss);
  const minVal = Math.min(order, chaos, abyss);

  // True Ending: Balanced Trinity across Order, Chaos, and Abyss
  if (maxVal >= 3 && maxVal - minVal <= 2) {
    return ENDINGS.rift_sealer;
  }
  if (order >= chaos && order >= abyss) {
    return ENDINGS.dawn_coronation;
  }
  if (chaos >= order && chaos >= abyss) {
    return ENDINGS.wandering_ember;
  }
  return ENDINGS.abyssal_sovereign;
}
