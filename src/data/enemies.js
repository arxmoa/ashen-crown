export const ENEMIES = {
  ash_hound: {
    id: 'ash_hound',
    name: '잿빛 사냥개',
    act: 1,
    tier: 'normal',
    maxHp: 38,
    goldReward: 22,
    intents: [
      { type: 'attack', value: 8, label: '물어뜯기 (8 피해)' },
      { type: 'buff', value: 2, label: '광기 울부짖음 (힘 +2)' },
      { type: 'attack', value: 11, label: '도약 강타 (11 피해)' }
    ]
  },
  rift_cultist: {
    id: 'rift_cultist',
    name: '균열 광신도',
    act: 1,
    tier: 'normal',
    maxHp: 42,
    goldReward: 25,
    intents: [
      { type: 'buff', value: 2, label: '심연 기도 (힘 +2)' },
      { type: 'attack', value: 9, label: '사슬 채찍 (9 피해)' },
      { type: 'defend', value: 8, label: '잿빛 장막 (방어 +8)' }
    ]
  },
  iron_inquisitor: {
    id: 'iron_inquisitor',
    name: '강철 심문관 [정예]',
    act: 1,
    tier: 'elite',
    maxHp: 64,
    goldReward: 48,
    intents: [
      { type: 'defend', value: 10, label: '율법의 방패 (방어 +10)' },
      { type: 'attack', value: 14, label: '단죄의 철퇴 (14 피해)' },
      { type: 'curse', value: 1, label: '낙인 각인 (저주 카드 1장 삽입)' }
    ]
  },
  warden_of_cinders: {
    id: 'warden_of_cinders',
    name: '잔불의 성채지기 말라카이 [1막 군주]',
    act: 1,
    tier: 'boss',
    maxHp: 96,
    goldReward: 85,
    intents: [
      { type: 'attack', value: 12, label: '화염 대검 (12 피해)' },
      { type: 'defend', value: 12, label: '용암 갑주 (방어 +12 + 힘 +1)' },
      { type: 'heavy', value: 18, label: '잿빛 심판 (18 강공격)' }
    ]
  },

  // Act 2
  silent_archon: {
    id: 'silent_archon',
    name: '침묵의 집정관',
    act: 2,
    tier: 'normal',
    maxHp: 62,
    goldReward: 34,
    intents: [
      { type: 'attack', value: 13, label: '침묵의 창 (13 피해)' },
      { type: 'curse', value: 1, label: '망각의 주문 (저주 1장 삽입)' },
      { type: 'attack', value: 15, label: '성가대 폭풍 (15 피해)' }
    ]
  },
  hollow_knight: {
    id: 'hollow_knight',
    name: '공허 갑주 기사',
    act: 2,
    tier: 'normal',
    maxHp: 68,
    goldReward: 36,
    intents: [
      { type: 'defend', value: 12, label: '중장 방어 (방어 +12)' },
      { type: 'attack', value: 16, label: '양손 대검 베기 (16 피해)' }
    ]
  },
  oracle_of_mirrors: {
    id: 'oracle_of_mirrors',
    name: '거울의 신탁자 [정예]',
    act: 2,
    tier: 'elite',
    maxHp: 88,
    goldReward: 62,
    intents: [
      { type: 'buff', value: 3, label: '운명 굴절 (힘 +3)' },
      { type: 'attack', value: 17, label: '파편 폭우 (17 피해)' },
      { type: 'defend', value: 14, label: '거울 결계 (방어 +14)' }
    ]
  },
  archbishop_velen: {
    id: 'archbishop_velen',
    name: '침묵의 대주교 벨렌 [2막 군주]',
    act: 2,
    tier: 'boss',
    maxHp: 132,
    goldReward: 110,
    intents: [
      { type: 'defend', value: 14, label: '대성당 성벽 (방어 +14)' },
      { type: 'attack', value: 16, label: '성광 섬멸 (16 피해)' },
      { type: 'curse', value: 1, label: '회개의 족쇄 (저주 1장 + 힘 +2)' },
      { type: 'heavy', value: 23, label: '천상의 붕괴 (23 강공격)' }
    ]
  },

  // Act 3
  rift_chimera: {
    id: 'rift_chimera',
    name: '균열 키메라',
    act: 3,
    tier: 'normal',
    maxHp: 86,
    goldReward: 44,
    intents: [
      { type: 'attack', value: 18, label: '차원 발톱 (18 피해)' },
      { type: 'buff', value: 3, label: '에테르 폭주 (힘 +3)' }
    ]
  },
  abyss_herald: {
    id: 'abyss_herald',
    name: '심연의 전령 [정예]',
    act: 3,
    tier: 'elite',
    maxHp: 112,
    goldReward: 78,
    intents: [
      { type: 'attack', value: 20, label: '공허 파동 (20 피해)' },
      { type: 'curse', value: 1, label: '심연 침식 (저주 1장 + 방어 +12)' },
      { type: 'heavy', value: 25, label: '균열 파열 (25 강공격)' }
    ]
  },
  ashen_monarch: {
    id: 'ashen_monarch',
    name: '잿빛 왕관의 찬탈자 아우렐리우스 [최종 군주]',
    act: 3,
    tier: 'boss',
    maxHp: 175,
    goldReward: 150,
    intents: [
      { type: 'buff', value: 3, label: '왕관 각성 (힘 +3 + 방어 +10)' },
      { type: 'attack', value: 20, label: '군주의 칙령 (20 피해)' },
      { type: 'curse', value: 1, label: '잿빛 대관 (저주 1장 삽입)' },
      { type: 'heavy', value: 28, label: '대균열 개방 (28 종말 강공격)' }
    ]
  }
};

export function createEnemyInstance(enemyId) {
  const base = ENEMIES[enemyId] || ENEMIES.ash_hound;
  return {
    ...base,
    hp: base.maxHp,
    block: 0,
    strength: 0,
    vulnerable: 0,
    poison: 0,
    intentIndex: 0
  };
}

export function pickEnemyForNode(rng, act, nodeType) {
  const candidates = Object.values(ENEMIES).filter((e) => {
    if (e.act !== act) return false;
    if (nodeType === 'boss') return e.tier === 'boss';
    if (nodeType === 'elite') return e.tier === 'elite';
    return e.tier === 'normal';
  });
  const chosen = candidates.length > 0 ? rng.pick(candidates) : ENEMIES.ash_hound;
  return createEnemyInstance(chosen.id);
}
