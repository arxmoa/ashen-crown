export const CARDS = {
  // Starter & Common
  rune_slash: {
    id: 'rune_slash',
    name: '룬 베기',
    type: 'attack',
    cost: 1,
    damage: 7,
    rarity: 'starter',
    desc: '적에게 7 피해를 줍니다. 운명 공명 배율의 영향을 받습니다.'
  },
  shield_bash: {
    id: 'shield_bash',
    name: '방패 강타',
    type: 'attack',
    cost: 1,
    damage: 5,
    block: 5,
    rarity: 'starter',
    desc: '방어도 5를 얻고 적에게 5 피해를 줍니다.'
  },
  sanctuary_ward: {
    id: 'sanctuary_ward',
    name: '성역의 수호',
    type: 'skill',
    cost: 1,
    block: 8,
    rarity: 'starter',
    desc: '방어도 8을 얻습니다.'
  },
  oath_strike: {
    id: 'oath_strike',
    name: '서약의 일격',
    type: 'attack',
    cost: 2,
    damage: 13,
    covenant: { order: 1 },
    rarity: 'starter',
    desc: '적에게 13 피해를 주고 질서 성약 +1을 얻습니다.'
  },
  fate_prayer: {
    id: 'fate_prayer',
    name: '운명의 기도',
    type: 'skill',
    cost: 0,
    critBoost: 15,
    draw: 1,
    rarity: 'starter',
    desc: '이번 턴 치명타 확률 +15%, 카드 1장을 뽑습니다.'
  },

  // Arcanist Starter
  aether_bolt: {
    id: 'aether_bolt',
    name: '에테르 화살',
    type: 'attack',
    cost: 1,
    damage: 6,
    critBoost: 10,
    rarity: 'starter',
    desc: '적에게 6 피해를 줍니다. 치명타 확률 +10% 보정.'
  },
  mana_barrier: {
    id: 'mana_barrier',
    name: '마나 결계',
    type: 'skill',
    cost: 1,
    block: 7,
    draw: 1,
    rarity: 'starter',
    desc: '방어도 7을 얻고 카드 1장을 뽑습니다.'
  },
  probability_surge: {
    id: 'probability_surge',
    name: '확률 쇄도',
    type: 'skill',
    cost: 1,
    critBoost: 25,
    gambitToken: 1,
    covenant: { chaos: 1 },
    rarity: 'starter',
    desc: '치명타 확률 +25%, 갬빗 토큰 +1, 혼돈 성약 +1.'
  },
  rift_cascade: {
    id: 'rift_cascade',
    name: '균열 연쇄폭',
    type: 'attack',
    cost: 2,
    damage: 11,
    scaleWithDiceSum: true,
    rarity: 'starter',
    desc: '11 피해 + 현재 운명 주사위 합계만큼 추가 피해를 줍니다.'
  },

  // Shadowblade Starter
  swift_cut: {
    id: 'swift_cut',
    name: '질풍 참격',
    type: 'attack',
    cost: 1,
    damage: 6,
    draw: 1,
    rarity: 'starter',
    desc: '적에게 6 피해를 주고 카드 1장을 뽑습니다.'
  },
  veil_step: {
    id: 'veil_step',
    name: '장막 보법',
    type: 'skill',
    cost: 1,
    block: 6,
    critBoost: 15,
    rarity: 'starter',
    desc: '방어도 6을 얻고 이번 턴 치명타 확률 +15%.'
  },
  venom_edge: {
    id: 'venom_edge',
    name: '맹독 칼날',
    type: 'skill',
    cost: 1,
    poison: 5,
    rarity: 'starter',
    desc: '적에게 중독 5를 부여합니다 (매 턴 방어 무시 피해).'
  },
  execution_gambit: {
    id: 'execution_gambit',
    name: '처형의 도박',
    type: 'attack',
    cost: 2,
    damage: 10,
    executeBonus: 12,
    covenant: { abyss: 1 },
    rarity: 'starter',
    desc: '10 피해. 적 체력이 50% 이하이면 +12 추가 피해. 심연 +1.'
  },

  // Reward Pool Cards
  crown_judgment: {
    id: 'crown_judgment',
    name: '왕관의 심판',
    type: 'attack',
    cost: 2,
    damage: 16,
    vulnerable: 2,
    covenant: { order: 1 },
    rarity: 'rare',
    desc: '16 피해를 주고 취약 2턴(받는 피해 +35%)을 부여합니다.'
  },
  aegis_fortress: {
    id: 'aegis_fortress',
    name: '이지스 대성채',
    type: 'skill',
    cost: 2,
    block: 18,
    strength: 1,
    rarity: 'rare',
    desc: '방어도 18과 힘(공격 피해 증가) +1을 얻습니다.'
  },
  abyssal_pact: {
    id: 'abyssal_pact',
    name: '심연의 밀약',
    type: 'skill',
    cost: 0,
    apGain: 2,
    selfDamage: 4,
    covenant: { abyss: 2 },
    rarity: 'rare',
    desc: '체력 4를 잃고 행동력(AP) +2와 심연 성약 +2를 얻습니다.'
  },
  chrono_reroll: {
    id: 'chrono_reroll',
    name: '시간 역행 주사위',
    type: 'skill',
    cost: 1,
    rerollAllDice: true,
    draw: 1,
    covenant: { chaos: 1 },
    rarity: 'uncommon',
    desc: '잠기지 않은 운명 주사위를 즉시 재굴림하고 카드 1장을 뽑습니다.'
  },
  solar_flare: {
    id: 'solar_flare',
    name: '태양 룬 폭발',
    type: 'attack',
    cost: 1,
    damage: 9,
    bonusPerSunDie: 5,
    rarity: 'uncommon',
    desc: '9 피해 + 현재 [태양] 주사위 1개당 +5 추가 피해.'
  },
  lunar_eclipse: {
    id: 'lunar_eclipse',
    name: '월식의 장막',
    type: 'skill',
    cost: 1,
    block: 9,
    bonusBlockPerMoonDie: 4,
    rarity: 'uncommon',
    desc: '방어도 9 + 현재 [달] 주사위 1개당 +4 추가 방어도.'
  },
  abyss_siphon: {
    id: 'abyss_siphon',
    name: '심연 흡수',
    type: 'attack',
    cost: 1,
    damage: 8,
    heal: 4,
    covenant: { abyss: 1 },
    rarity: 'uncommon',
    desc: '8 피해를 주고 체력을 4 회복합니다. 심연 성약 +1.'
  },
  twin_fates: {
    id: 'twin_fates',
    name: '쌍둥이 운명',
    type: 'attack',
    cost: 1,
    damage: 5,
    hits: 2,
    rarity: 'uncommon',
    desc: '적에게 5 피해를 2회 입힙니다 (힘 및 공명 보너스 2회 적용).'
  },
  celestial_anvil: {
    id: 'celestial_anvil',
    name: '성계의 모루',
    type: 'power',
    cost: 2,
    strength: 3,
    covenant: { order: 1 },
    rarity: 'rare',
    desc: '전투 종료 시까지 힘 +3을 얻습니다. 질서 성약 +1.'
  },
  chaos_roulette: {
    id: 'chaos_roulette',
    name: '혼돈의 룰렛',
    type: 'attack',
    cost: 1,
    damage: 4,
    randomBonusMax: 18,
    covenant: { chaos: 2 },
    rarity: 'rare',
    desc: '4 ~ 22 사이의 무작위 피해를 입히고 혼돈 성약 +2를 얻습니다.'
  },

  // Curses
  curse_ash: {
    id: 'curse_ash',
    name: '잿빛 망령의 저주',
    type: 'curse',
    cost: 1,
    unplayable: true,
    rarity: 'curse',
    desc: '사용 불가. 손에 남아 턴이 종료되면 체력 2를 잃습니다.'
  }
};

export function getCard(id) {
  const base = CARDS[id];
  if (!base) {
    throw new Error(`Unknown card id: ${id}`);
  }
  return { ...base };
}

export function getRewardCardPool() {
  return Object.values(CARDS).filter(
    (c) => c.rarity !== 'starter' && c.rarity !== 'curse'
  );
}
