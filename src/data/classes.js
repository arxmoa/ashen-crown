export const CLASSES = [
  {
    id: 'vanguard',
    name: '성전 기사 (Vanguard)',
    title: '이지스의 후예 · 룬 방벽 수호자',
    legacy: 'RIFT GAMBIT 기체 [이지스]의 방어 역장 기술이 성기사단의 룬 판금으로 계승됨',
    maxHp: 84,
    ap: 3,
    gambitTokens: 2,
    startingRelic: 'aegis_crest',
    passiveName: '철벽의 서약',
    passiveDesc: '매 턴 시작 시 방어도 +4를 얻고, 태양 주사위 1개당 방어 카드 효율 +15%.',
    starterDeck: [
      'rune_slash',
      'rune_slash',
      'shield_bash',
      'shield_bash',
      'sanctuary_ward',
      'sanctuary_ward',
      'oath_strike',
      'fate_prayer'
    ],
    lore: '대균열 봉인 이후 왕국의 첫 성채를 세운 수호 기사단. 흔들리지 않는 방패와 질서의 맹세로 심연의 침식을 막아냅니다.'
  },
  {
    id: 'arcanist',
    name: '비전 유랑자 (Arcanist)',
    title: '볼트의 계승자 · 에테르 주사위 술사',
    legacy: 'RIFT GAMBIT 기체 [볼트]의 과충전 코어가 비전 마도서의 에테르 주사위로 변모함',
    maxHp: 68,
    ap: 3,
    gambitTokens: 3,
    startingRelic: 'volt_astrolabe',
    passiveName: '확률 왜곡',
    passiveDesc: '운명 갬빗 성공 시 행동력(AP) +1 및 카드 1장을 추가로 뽑습니다.',
    starterDeck: [
      'aether_bolt',
      'aether_bolt',
      'aether_bolt',
      'mana_barrier',
      'mana_barrier',
      'probability_surge',
      'rift_cascade',
      'fate_prayer'
    ],
    lore: '추락한 성간 함선의 동력핵에서 마력을 길어 올린 학파. 주사위 눈금과 확률의 틈새를 비틀어 폭발적인 연쇄 마법을 엮습니다.'
  },
  {
    id: 'shadowblade',
    name: '그림자 칼날 (Shadowblade)',
    title: '로닌의 그림자 · 잿빛 암살자',
    legacy: 'RIFT GAMBIT 기체 [로닌]의 초고속 기동 칼날이 잿빛 단검술로 전해짐',
    maxHp: 74,
    ap: 3,
    gambitTokens: 2,
    startingRelic: 'ronin_fang',
    passiveName: '약점 간파',
    passiveDesc: '치명타 발동 시 적에게 중독 3을 부여하고 다음 공격 피해 +20%.',
    starterDeck: [
      'swift_cut',
      'swift_cut',
      'swift_cut',
      'veil_step',
      'veil_step',
      'venom_edge',
      'execution_gambit',
      'fate_prayer'
    ],
    lore: '왕관의 어두운 이면을 지키는 첩보 길드. 적의 공격 의도를 미리 읽고, 확률의 칼날 끝으로 급소를 꿰뚫습니다.'
  }
];

export function getClassById(id) {
  return CLASSES.find((c) => c.id === id) || CLASSES[0];
}
