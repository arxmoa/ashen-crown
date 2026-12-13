export const CLASSES = [
  {
    id: 'vanguard',
    heroineId: 'seraphina',
    name: '세라피나 (Seraphina)',
    roleLabel: '백은의 성전기사단장',
    title: '이지스의 성녀 · 룬 방벽의 수호기사',
    quote: '「검과 방패, 그리고 이 심장까지도—당신과 발렌티아의 내일을 위해 바치겠어요.」',
    maxHp: 84,
    ap: 3,
    gambitTokens: 2,
    startingRelic: 'aegis_crest',
    passiveName: '성녀의 서약',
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
    lore: '은빛 장발과 금빛 눈동자를 지닌 최연소 성전기사단장. 엄격하고 고결해 보이지만, 단장인 당신 앞에서는 서투른 다정함을 감추지 못합니다.'
  },
  {
    id: 'arcanist',
    heroineId: 'lilithbelle',
    name: '리리스벨 (Lilithbelle)',
    roleLabel: '별빛의 비전 마도사',
    title: '볼트의 계승자 · 확률을 비트는 천재 마녀',
    quote: '「후훗, 운명의 주사위 눈금 정도는 내가 살짝 속여줄 수 있다구? 물론 보상은… 알지?」',
    maxHp: 68,
    ap: 3,
    gambitTokens: 3,
    startingRelic: 'volt_astrolabe',
    passiveName: '마녀의 확률 왜곡',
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
    lore: '보랏빛 트윈테일을 휘날리는 아카데미의 이단아. 장난기 가득한 미소 뒤에 천 년 전 대균열의 비밀을 혼자 짊어지려는 다정함을 숨기고 있습니다.'
  },
  {
    id: 'shadowblade',
    heroineId: 'ayame',
    name: '아야메 (Ayame)',
    roleLabel: '잿빛 월하의 호위무사',
    title: '로닌의 그림자 · 붉은 매듭의 암살 무희',
    quote: '「…등 뒤는 걱정하지 마십시오. 당신을 노리는 그림자는 제가 먼저 베어낼 테니.」',
    maxHp: 74,
    ap: 3,
    gambitTokens: 2,
    startingRelic: 'ronin_fang',
    passiveName: '월하의 약점 간파',
    passiveDesc: '치명타 발동 시 적에게 중독 3을 부여하고 치명타 피해가 증폭됩니다.',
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
    lore: '칠흑 같은 포니테일과 붉은 눈동자의 전속 호위무사. 말수는 적지만 당신이 위험에 처할 때마다 가장 먼저 칼날을 뽑아 드는 헌신적인 파트너입니다.'
  }
];

export function getClassById(id) {
  return CLASSES.find((c) => c.id === id) || CLASSES[0];
}
