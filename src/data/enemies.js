// All enemies, elites, and Act bosses are charismatic 2D bishoujo rivals & guardians

export const ENEMIES = {
  ash_hound: {
    id: 'ash_hound',
    name: '발키리 견습생 베아트리체',
    act: 1,
    tier: 'normal',
    maxHp: 38,
    goldReward: 24,
    introQuote: '「성문은 한 발짝도 통과시킬 수 없어요! 제 창술을 받아보세요!」',
    intents: [
      { type: 'attack', value: 8, label: '질풍 창격 (8 피해)' },
      { type: 'buff', value: 2, label: '기사단 함성 (힘 +2)' },
      { type: 'attack', value: 11, label: '돌격 찌르기 (11 피해)' }
    ]
  },
  rift_cultist: {
    id: 'rift_cultist',
    name: '진홍의 심문관 로잘린',
    act: 1,
    tier: 'normal',
    maxHp: 42,
    goldReward: 26,
    introQuote: '「어머, 이단자의 냄새가 나네요? 제가 상냥하게 단죄해 드릴게요.」',
    intents: [
      { type: 'buff', value: 2, label: '금단 영창 (힘 +2)' },
      { type: 'attack', value: 9, label: '장미 채찍 (9 피해)' },
      { type: 'defend', value: 8, label: '성당 결계 (방어 +8)' }
    ]
  },
  iron_inquisitor: {
    id: 'iron_inquisitor',
    name: '이단심문관장 로잘린 [정예]',
    act: 1,
    tier: 'elite',
    maxHp: 64,
    goldReward: 50,
    introQuote: '「도망칠 생각은 마세요. 당신의 죄악을 제 손으로 직접 심판하겠어요!」',
    intents: [
      { type: 'defend', value: 10, label: '성녀의 방패 (방어 +10)' },
      { type: 'attack', value: 14, label: '단죄의 성광 (14 피해)' },
      { type: 'curse', value: 1, label: '속죄의 낙인 (저주 카드 1장 삽입)' }
    ]
  },
  warden_of_cinders: {
    id: 'warden_of_cinders',
    name: '잔불의 홍련기사 아스트리드 [1막 군주]',
    act: 1,
    tier: 'boss',
    maxHp: 94,
    goldReward: 88,
    introQuote: '「이 성채를 지나가고 싶다면, 내 불꽃의 검을 이겨내고 증명해 봐!」',
    intents: [
      { type: 'attack', value: 12, label: '홍련 연격 (12 피해)' },
      { type: 'defend', value: 12, label: '불꽃 갑주 (방어 +12 + 힘 +1)' },
      { type: 'heavy', value: 18, label: '여명의 일섬 (18 강공격)' }
    ]
  },

  // Act 2
  silent_archon: {
    id: 'silent_archon',
    name: '거울의 무녀 셀레네',
    act: 2,
    tier: 'normal',
    maxHp: 62,
    goldReward: 35,
    introQuote: '「은빛 거울에 비친 당신의 미래는… 여기서 멈추는 것으로 나와 있어요.」',
    intents: [
      { type: 'attack', value: 13, label: '월광 파편 (13 피해)' },
      { type: 'curse', value: 1, label: '환영의 속삭임 (저주 1장 삽입)' },
      { type: 'attack', value: 15, label: '거울 폭풍 (15 피해)' }
    ]
  },
  hollow_knight: {
    id: 'hollow_knight',
    name: '침묵의 성녀 카밀라',
    act: 2,
    tier: 'normal',
    maxHp: 68,
    goldReward: 38,
    introQuote: '「…기도를 방해하지 말아 주세요. 제 노래가 끝나면 모든 것이 평온해질 테니.」',
    intents: [
      { type: 'defend', value: 12, label: '성가대 수호막 (방어 +12)' },
      { type: 'attack', value: 16, label: '진혼곡 파동 (16 피해)' }
    ]
  },
  oracle_of_mirrors: {
    id: 'oracle_of_mirrors',
    name: '월하의 신탁자 셀레네 [정예]',
    act: 2,
    tier: 'elite',
    maxHp: 88,
    goldReward: 65,
    introQuote: '「운명의 주사위마저 내 거울 앞에서는 진실을 숨길 수 없답니다.」',
    intents: [
      { type: 'buff', value: 3, label: '운명 굴절 (힘 +3)' },
      { type: 'attack', value: 17, label: '천 개의 거울창 (17 피해)' },
      { type: 'defend', value: 14, label: '월식 결계 (방어 +14)' }
    ]
  },
  archbishop_velen: {
    id: 'archbishop_velen',
    name: '백야의 대주교 아우렐리아 [2막 군주]',
    act: 2,
    tier: 'boss',
    maxHp: 130,
    goldReward: 115,
    introQuote: '「어리석은 반역자여, 대성당의 백야 아래 무릎을 꿇고 구원을 청하거라!」',
    intents: [
      { type: 'defend', value: 14, label: '백야의 성벽 (방어 +14)' },
      { type: 'attack', value: 16, label: '천상의 심판광 (16 피해)' },
      { type: 'curse', value: 1, label: '성녀의 족쇄 (저주 1장 + 힘 +2)' },
      { type: 'heavy', value: 23, label: '대성당 종말의 찬가 (23 강공격)' }
    ]
  },

  // Act 3
  rift_chimera: {
    id: 'rift_chimera',
    name: '균열의 사도 벨벳',
    act: 3,
    tier: 'normal',
    maxHp: 85,
    goldReward: 46,
    introQuote: '「꺄하핫! 여제님께 가기 전에 나랑 먼저 즐거운 놀이를 해볼까?」',
    intents: [
      { type: 'attack', value: 18, label: '차원 리본 채찍 (18 피해)' },
      { type: 'buff', value: 3, label: '에테르 각성 (힘 +3)' }
    ]
  },
  abyss_herald: {
    id: 'abyss_herald',
    name: '심연의 총희 벨벳 [정예]',
    act: 3,
    tier: 'elite',
    maxHp: 110,
    goldReward: 80,
    introQuote: '「후훗, 꽤 끈질기네? 그렇다면 나도 진심을 다해 상대해 줄게!」',
    intents: [
      { type: 'attack', value: 20, label: '심연의 입맞춤 (20 피해)' },
      { type: 'curse', value: 1, label: '매혹의 저주 (저주 1장 + 방어 +12)' },
      { type: 'heavy', value: 25, label: '차원 붕괴 왈츠 (25 강공격)' }
    ]
  },
  ashen_monarch: {
    id: 'ashen_monarch',
    name: '잿빛 왕관의 여제 엘리시아 [최종 군주]',
    act: 3,
    tier: 'boss',
    maxHp: 170,
    goldReward: 160,
    introQuote: '「천 년의 고독 끝에 드디어 왔구나… 자, 네가 짊어진 운명과 사랑을 나에게 증명해 보여라!」',
    intents: [
      { type: 'buff', value: 3, label: '왕관 공명 (힘 +3 + 방어 +10)' },
      { type: 'attack', value: 20, label: '여제의 칙령 (20 피해)' },
      { type: 'curse', value: 1, label: '잿빛 대관의 무게 (저주 1장 삽입)' },
      { type: 'heavy', value: 27, label: '대균열 개방 · 별의 종언 (27 강공격)' }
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
