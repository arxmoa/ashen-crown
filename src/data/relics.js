export const RELICS = {
  aegis_crest: {
    id: 'aegis_crest',
    name: '이지스의 성문장',
    rarity: 'starter',
    desc: '전투 시작 시 방어도 +8을 얻고, 매 턴 기본 방어도 +4를 부여합니다.',
    lore: '천 년 전 궤도 방어선의 함선 장갑을 녹여 벼려낸 성기사의 문장.'
  },
  volt_astrolabe: {
    id: 'volt_astrolabe',
    name: '볼트의 아스트롤라베',
    rarity: 'starter',
    desc: '모든 공격의 기본 치명타 확률 +12%. 갬빗 성공 시 에너지 +1.',
    lore: '균열의 확률 파동을 관측하던 항법사의 천문기.'
  },
  ronin_fang: {
    id: 'ronin_fang',
    name: '로닌의 흑요석 송곳니',
    rarity: 'starter',
    desc: '전투 첫 턴에 공격 피해 +4. 치명타 발동 시 적에게 중독 3 부여.',
    lore: '차원의 틈을 가르던 단검의 파편을 깎아 만든 암살자의 부적.'
  },
  loaded_bone_die: {
    id: 'loaded_bone_die',
    name: '속임수 뼈주사위',
    rarity: 'common',
    desc: '운명 주사위의 치명타 확률 보정 +10%, 갬빗 토큰 최대치 +1.',
    lore: '어느 도박사가 사형대 위에서도 끝까지 쥐고 있던 상아 주사위.'
  },
  ashen_chalice: {
    id: 'ashen_chalice',
    name: '잿빛 성배',
    rarity: 'common',
    desc: '전투 승리 시 체력을 6 회복합니다.',
    lore: '식어버린 재 속에서도 은은한 온기를 품는 성배.'
  },
  order_scales: {
    id: 'order_scales',
    name: '율법의 황금 천칭',
    rarity: 'uncommon',
    desc: '질서 성약 1점당 모든 방어 카드의 방어도 +1.',
    lore: '왕국의 재판관이 죄와 공덕을 달던 절대 균형의 저울.'
  },
  chaos_prism: {
    id: 'chaos_prism',
    name: '혼돈의 프리즘',
    rarity: 'uncommon',
    desc: '주사위가 [삼위일체 균형]일 때 모든 피해 +6.',
    lore: '빛을 일곱 갈래의 예측 불가능한 궤적으로 굴절시키는 수정.'
  },
  abyss_crown_shard: {
    id: 'abyss_crown_shard',
    name: '심연 왕관의 파편',
    rarity: 'rare',
    desc: '매 턴 시작 시 AP +1을 얻지만, 전투 시작 시 체력 4를 잃습니다.',
    lore: '균열 너머의 왕좌에서 떨어져 나온 검은 금속 조각.'
  },
  chronicle_quill: {
    id: 'chronicle_quill',
    name: '연대기 작가의 깃펜',
    rarity: 'common',
    desc: '이벤트 선택 시 획득하는 골드 +25%, 전투 첫 턴 카드 +1장 드로우.',
    lore: '역사의 분기점을 기록할 때마다 스스로 잉크를 머금는 깃펜.'
  },
  ember_heart: {
    id: 'ember_heart',
    name: '잔불의 심장석',
    rarity: 'rare',
    desc: '치명타 배율이 1.5배에서 1.85배로 증가합니다.',
    lore: '대균열이 닫히던 날 마지막으로 타오른 불꽃의 결정.'
  }
};

export function getRelic(id) {
  return RELICS[id] ? { ...RELICS[id] } : null;
}

export function getRandomRelics(rng, ownedIds = [], count = 3) {
  const pool = Object.values(RELICS).filter(
    (r) => r.rarity !== 'starter' && !ownedIds.includes(r.id)
  );
  return rng.shuffle(pool).slice(0, count);
}
