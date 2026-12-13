export const ORIGINS = [
  {
    id: 'fallen_bastard',
    name: '몰락 성채의 서자',
    flag: 'noble_blood',
    bonusSummary: '시작 금화 +40G · 질서 +1 · 왕실/귀족 특수 선택지 해금',
    goldBonus: 40,
    hpBonus: 0,
    gambitBonus: 0,
    covenant: { order: 1 },
    lore: '무너진 잿빛 왕조의 방계 혈통. 왕실 문장의 인장 반지를 품은 채 빼앗긴 왕좌의 진실을 쫓습니다.'
  },
  {
    id: 'rift_observer',
    name: '균열 관측소의 견습생',
    flag: 'rift_scholar',
    bonusSummary: '시작 갬빗 토큰 +1 · 혼돈 +1 · 고대 함선/에테르 해독 선택지 해금',
    goldBonus: 0,
    hpBonus: 0,
    gambitBonus: 1,
    covenant: { chaos: 1 },
    lore: '천 년 전 RIFT GAMBIT의 항법 비석을 연구하던 천문 학도. 주사위의 확률 파동을 읽어냅니다.'
  },
  {
    id: 'ash_deserter',
    name: '잿빛 길드의 탈영병',
    flag: 'guild_shadow',
    bonusSummary: '최대 체력 +10 · 심연 +1 · 암시장/기습/밀수 선택지 해금',
    goldBonus: 15,
    hpBonus: 10,
    gambitBonus: 0,
    covenant: { abyss: 1 },
    lore: '변방 용병단에서 살아남은 베테랑. 험악한 뒷골목의 생리와 위기 돌파법을 몸으로 익혔습니다.'
  },
  {
    id: 'exiled_scribe',
    name: '침묵 수도원의 파문 필경사',
    flag: 'heretic_scribe',
    bonusSummary: '시작 유물 [연대기 작가의 깃펜] · 질서 +1 / 심연 +1 · 금서 해독 해금',
    goldBonus: 0,
    hpBonus: 0,
    gambitBonus: 0,
    extraRelic: 'chronicle_quill',
    covenant: { order: 1, abyss: 1 },
    lore: '대주교가 불태우려던 금단의 연대기를 몰래 필사해 달아난 기록자. 숨겨진 역사의 틈을 꿰뚫어 봅니다.'
  }
];

export function getOriginById(id) {
  return ORIGINS.find((o) => o.id === id) || ORIGINS[0];
}
