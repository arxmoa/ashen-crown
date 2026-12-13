export const ACTS = [
  {
    act: 1,
    name: '1막: 잿빛 변경의 성채 (Ashen Frontier)',
    subtitle: '은빛 성녀와 별빛 마녀가 모이는 변방의 전초 기지'
  },
  {
    act: 2,
    name: '2막: 백야의 대성당 (Cathedral of White Night)',
    subtitle: '금지된 연대기와 타락 수녀의 비밀이 잠든 성역'
  },
  {
    act: 3,
    name: '3막: 균열의 왕좌 (Throne of the Rift)',
    subtitle: '잿빛 왕관의 여제 엘리시아가 기다리는 운명의 종착지'
  }
];

export const STORY_EVENTS = [
  {
    id: 'fallen_star_altar',
    act: 1,
    scene: 'altar',
    speakerId: 'lilithbelle',
    expression: 'smile',
    title: '별빛 제단과 성간 유적의 공명',
    prose:
      '덩굴에 덮인 고대 함선 제단 위로 푸른 에테르 불꽃이 피어오릅니다. 뾰족한 마녀 모자를 쓴 리리스벨이 눈을 반짝이며 당신의 소매를 잡아당깁니다.\n\n제단 위에는 [봉인된 별의 성물함]과 운명의 룬 주사위가 나란히 놓여 있습니다.',
    quote: '「어머나, 이 마력 파동 좀 봐! 단장, 나랑 같이 이 성물함의 비밀을 풀어보지 않을래?」',
    choices: [
      {
        label: '리리스벨과 손을 맞잡고 성물함의 봉인을 안정화한다 (리리스벨 호감 +1 · 연쇄 서사 개방)',
        prob: 1.0,
        covenant: { order: 1, chaos: 1 },
        affection: { heroineId: 'lilithbelle', amount: 1 },
        successText: '두 사람의 마력이 공명하며 상처를 치유하고 [봉인된 별의 성물함]을 안전하게 회수했습니다!',
        reward: { heal: 14, gold: 30, grantFlag: 'star_reliquary_1' }
      },
      {
        label: '[주사위 판정: 합계 10 이상] 운명의 주사위를 굴려 과충전 마력을 흡수한다',
        diceCheck: { targetSum: 10 },
        covenant: { chaos: 2 },
        affection: { heroineId: 'lilithbelle', amount: 1 },
        successText: '완벽한 주사위 공명! 희귀 성물과 갬빗 토큰을 획득하고 리리스벨이 감탄하며 박수를 칩니다.',
        failText: '역류한 에테르에 살짝 데었지만 리리스벨이 서둘러 치유 마법을 걸어줍니다. 체력 8 감소.',
        reward: { relic: true, gambitTokens: 1 },
        penalty: { damage: 8 }
      },
      {
        label: '[출신: 균열 관측소] 항법 비석의 좌표를 해독해 카시안의 유언을 추출한다',
        requiresFlag: 'rift_scholar',
        prob: 1.0,
        covenant: { chaos: 1, order: 1 },
        successText: '고대 항해사 카시안의 첫 번째 기록과 갬빗 토큰 +2, 금화 45G를 확보했습니다!',
        reward: { gambitTokens: 2, gold: 45, grantFlag: 'cassian_log_1' }
      },
      {
        label: '심연의 틈을 열어 금단의 힘을 취한다 (성공률 60% · 아야메 호감 +1)',
        prob: 0.6,
        covenant: { abyss: 3 },
        affection: { heroineId: 'ayame', amount: 1 },
        successText: '어둠 속에서 왕관의 전리품과 막대한 금화를 끌어올렸습니다!',
        failText: '균열의 속삭임이 스며들어 저주 카드가 추가되었지만 아야메가 곁을 지켜주었습니다.',
        reward: { gold: 75, cardId: 'abyssal_pact' },
        penalty: { curseId: 'curse_ash', damage: 5 }
      }
    ]
  },
  {
    id: 'weeping_pilgrim',
    act: 1,
    scene: 'mirror',
    speakerId: 'claire',
    expression: 'blush',
    title: '성문 앞의 수녀 클레어와 은빛 거울',
    prose:
      '무너진 예배당 앞에서 레이스 베일을 쓴 금발의 수녀 클레어가 은빛 거울을 품에 안은 채 당신을 반깁니다.\n\n그녀는 당신의 눈동자를 가만히 들여다보며 조용히 속삭입니다.',
    quote: '「어머, 당신에게선 아주 특별한 운명의 향기가 나네요… 제 기도를 받아주시겠어요?」',
    choices: [
      {
        label: '클레어의 기도를 받아들이고 덱의 불필요한 카드 1장을 정화한다 (금화 25G · 클레어 호감 +1)',
        requiresGold: 25,
        prob: 1.0,
        covenant: { order: 1 },
        affection: { heroineId: 'claire', amount: 1 },
        successText: '클레어가 상냥하게 미소 지으며 촛불로 잡념을 태워 없앴습니다. 덱이 한층 정교해졌습니다.',
        reward: { gold: -25, purgeCard: true }
      },
      {
        label: '[출신: 몰락 성채의 서자] 왕실 인장을 내보여 숨겨진 왕가 금고를 연다',
        requiresFlag: 'noble_blood',
        prob: 1.0,
        covenant: { order: 2 },
        affection: { heroineId: 'isolde', amount: 1 },
        successText: '클레어가 공손히 예를 갖추며 옛 왕실의 비자금 75G를 건넸습니다!',
        reward: { gold: 75, heal: 10 }
      },
      {
        label: '은빛 거울 파편을 받고 그녀와 다정한 대화를 나눈다 (성공률 70% · 클레어 호감 +2)',
        prob: 0.7,
        covenant: { chaos: 1 },
        affection: { heroineId: 'claire', amount: 2 },
        successText: '거울 파편이 빛나며 금화 55G와 최대 체력 +6을 부여했습니다! (거울 연쇄 서사 개방)',
        failText: '거울이 금이 갔지만 클레어가 수줍게 웃으며 상처를 치유해 주었습니다.',
        reward: { gold: 55, maxHp: 6, grantFlag: 'silver_mirror_1' },
        penalty: { damage: 4 }
      }
    ]
  },
  {
    id: 'ash_smuggler_camp',
    act: 1,
    scene: 'altar',
    speakerId: 'noctis',
    expression: 'smile',
    title: '여우귀 연금술사 녹티스의 비밀 마차',
    prose:
      '성채 뒷골목의 은밀한 테라스에 보라색 에테르 등불을 매단 마차가 멈춰 섰습니다. 은빛 여우 귀를 쫑긋거리는 상인 녹티스가 부채를 펼치며 웃습니다.',
    quote: '「어라, 멋쟁이 지휘관님 납셨네~ 오늘만 특별히 귀한 성물을 싸게 넘겨줄까 하는데?」',
    choices: [
      {
        label: '[출신: 잿빛 길드의 탈영병] 길드 암호를 대고 특별 보급품을 받는다 (녹티스 호감 +2)',
        requiresFlag: 'guild_shadow',
        prob: 1.0,
        covenant: { abyss: 1, chaos: 1 },
        affection: { heroineId: 'noctis', amount: 2 },
        successText: '녹티스가 반갑게 꼬리를 흔들며 희귀 유물 1개와 금화 40G를 선물했습니다!',
        reward: { relic: true, gold: 40 }
      },
      {
        label: '금화 50G를 지불하고 고대 성물을 구매한다 (녹티스 호감 +1)',
        requiresGold: 50,
        prob: 1.0,
        covenant: { chaos: 1 },
        affection: { heroineId: 'noctis', amount: 1 },
        successText: '녹티스가 윙크하며 상자 속에서 반짝이는 고대 성물을 꺼내 주었습니다!',
        reward: { gold: -50, relic: true }
      },
      {
        label: '녹티스와 주사위 한 판 승부를 벌인다 (성공률 65% · 녹티스 호감 +1)',
        prob: 0.65,
        covenant: { chaos: 2 },
        affection: { heroineId: 'noctis', amount: 1 },
        successText: '완승! 녹티스가 분하다는 듯 볼을 부풀리며 금화 80G를 내놓았습니다.',
        failText: '여우의 속임수에 넘어가 금화 20G를 잃었습니다!',
        reward: { gold: 80 },
        penalty: { gold: -20 }
      }
    ]
  },

  // Act 2 Events & Chain Continuations
  {
    id: 'star_reliquary_decode',
    act: 2,
    scene: 'cathedral',
    speakerId: 'seraphina',
    expression: 'blush',
    requiresFlag: 'star_reliquary_1',
    title: '[연쇄 서사] 별의 성물함과 성녀의 축복',
    prose:
      '1막에서 회수한 [봉인된 별의 성물함]이 대성당 성가대 홀에 들어서자 눈부신 은빛으로 공명합니다. 세라피나가 성검을 세우고 당신 곁에 바짝 다가섭니다.',
    quote: '「당신이 소중히 간직해 온 성물함이 대답하고 있어요… 제 성광의 마력을 보탤게요!」',
    choices: [
      {
        label: '[주사위 판정: 합계 10 이상] 세라피나와 함께 삼중 자물쇠를 해독한다 (세라피나 호감 +2)',
        diceCheck: { targetSum: 10 },
        covenant: { order: 2, chaos: 1 },
        affection: { heroineId: 'seraphina', amount: 2 },
        successText: '성물함이 열리며 고대 유물과 최대 체력 +10을 부여했습니다! 세라피나가 환하게 미소 짓습니다.',
        failText: '자물쇠가 튕겨 나갔지만 세라피나가 몸을 날려 당신을 감싸 안았습니다. 체력 6 감소.',
        reward: { relic: true, maxHp: 10, grantFlag: 'star_reliquary_2' },
        penalty: { damage: 6 }
      },
      {
        label: '심연의 룬으로 봉인을 즉시 개방한다 (확정 보상 · 이졸데 호감 +1)',
        prob: 1.0,
        covenant: { abyss: 3 },
        affection: { heroineId: 'isolde', amount: 1 },
        successText: '진홍빛 불꽃이 봉인을 녹였습니다. [심연의 밀약] 카드와 65G를 획득했습니다!',
        reward: { cardId: 'abyssal_pact', gold: 65, grantFlag: 'star_reliquary_2' }
      }
    ]
  },
  {
    id: 'cathedral_library',
    act: 2,
    scene: 'cathedral',
    speakerId: 'isolde',
    expression: 'fierce',
    title: '백야의 금서고와 몰락 황녀 이졸데',
    prose:
      '수천 권의 고서가 잠든 대성당 지하 서고에서, 찢어진 진홍 드레스 차림의 황녀 이졸데가 왕가의 족보를 뒤적이고 있습니다. 당신을 발견한 그녀가 짐짓 고개를 빳빳이 듭니다.',
    quote: '「흥, 감히 짐의 서고에 발을 들이다니… 뭐, 네가 도와준다면 특별히 보상을 내릴 수도 있지!」',
    choices: [
      {
        label: '이졸데의 서고 탐색을 정중히 돕는다 (이졸데 호감 +2 · 성계의 모루 획득)',
        prob: 1.0,
        covenant: { order: 2 },
        affection: { heroineId: 'isolde', amount: 2 },
        successText: '이졸데가 얼굴을 붉히며 왕가의 비급 [성계의 모루] 카드를 하사했습니다!',
        reward: { cardId: 'celestial_anvil', gold: 35 }
      },
      {
        label: '[출신: 파문 필경사] 숨겨진 여백의 암호를 해독해 금단의 유물을 찾는다',
        requiresFlag: 'heretic_scribe',
        prob: 1.0,
        covenant: { abyss: 2, order: 1 },
        affection: { heroineId: 'isolde', amount: 1 },
        successText: '당신만이 읽을 수 있는 필사본 뒤편에서 고대 성물과 카시안의 기록을 발견했습니다!',
        reward: { relic: true, gold: 45, grantFlag: 'cassian_log_1' }
      },
      {
        label: '금서고의 봉인을 찢고 혼돈의 지식을 탐닉한다 (성공률 65%)',
        prob: 0.65,
        covenant: { chaos: 2, abyss: 1 },
        successText: '폭주하는 마력 속에서 희귀 유물과 갬빗 토큰을 획득했습니다!',
        failText: '폭주한 양피지들이 영혼을 할퀴었습니다. 저주 카드를 얻고 체력 6 감소.',
        reward: { relic: true, gambitTokens: 1 },
        penalty: { curseId: 'curse_ash', damage: 6 }
      }
    ]
  },
  {
    id: 'mirror_confessional',
    act: 2,
    scene: 'mirror',
    speakerId: 'ayame',
    expression: 'blush',
    title: '거울의 회랑과 월하의 호위무사',
    prose:
      '은빛 수은 거울이 늘어선 회랑에서 아야메가 당신의 소매 끝을 조용히 붙잡습니다. 거울 속에는 평화로운 시대를 살아가는 두 사람의 환영이 비치고 있습니다.',
    quote: '「…거울이 보여주는 환상이라도, 당신과 나란히 걷는 미래는… 조금 마음이 놓입니다.」',
    choices: [
      {
        label: '「환상이 아니라 반드시 현실로 만들자, 아야메.」 (확정 보상 · 아야메 호감 +2)',
        prob: 1.0,
        covenant: { order: 2 },
        affection: { heroineId: 'ayame', amount: 2 },
        successText: '아야메가 수줍게 고개를 끄덕이며 최대 체력 +8과 체력 16 회복을 얻었습니다.',
        reward: { maxHp: 8, heal: 16 }
      },
      {
        label: '거울 속 심연의 그림자와 힘을 교환한다 (성공률 75% · 심연 +3)',
        prob: 0.75,
        covenant: { abyss: 3 },
        successText: '심연의 권능이 혈관에 흐릅니다! 희귀 유물과 55 골드를 얻었습니다.',
        failText: '영혼의 일부가 잠식되어 체력 10을 잃었습니다.',
        reward: { relic: true, gold: 55 },
        penalty: { damage: 10 }
      }
    ]
  },

  // Act 3 Events & Chain Finale
  {
    id: 'cassian_final_beacon',
    act: 3,
    scene: 'throne',
    speakerId: 'elysia',
    expression: 'smile',
    requiresFlag: 'cassian_log_1',
    title: '[연쇄 서사] 여제 엘리시아의 기억 조각',
    prose:
      '균열의 왕좌 직전, 천 년 전 대균열을 홀로 막아섰던 초대 여제 엘리시아의 사념체가 은빛과 장밋빛 머리카락을 흩날리며 나타납니다.',
    quote: '「카시안의 기록을 품고 여기까지 왔구나… 부디 내 잿빛 왕관의 저주를 끊어다오.」',
    choices: [
      {
        label: '엘리시아의 마음을 받아들여 삼위일체 균형을 조율한다 (질서+1, 혼돈+1, 심연+1)',
        prob: 1.0,
        covenant: { order: 1, chaos: 1, abyss: 1 },
        successText: '세 성약의 빛이 공명하며 체력 20 회복 및 갬빗 토큰 +2를 부여합니다!',
        reward: { heal: 20, gambitTokens: 2 }
      },
      {
        label: '봉화의 남은 에테르 코어를 전부 흡수한다 (확정 보상)',
        prob: 1.0,
        covenant: { chaos: 2 },
        successText: '폭발적인 에테르가 흐르며 희귀 유물과 금화 70G를 획득했습니다!',
        reward: { relic: true, gold: 70 }
      }
    ]
  },
  {
    id: 'rift_bridge_gambit',
    act: 3,
    scene: 'throne',
    speakerId: 'lilithbelle',
    expression: 'blush',
    title: '별빛 유리 다리와 최후의 약속',
    prose:
      '왕좌로 이어지는 마지막 심연 위, 별빛으로 이루어진 유리 다리가 펼쳐집니다. 히로인들이 당신의 등 뒤에서 든든하게 무기를 고쳐 쥡니다.',
    quote: '「자, 마지막 승부야! 어떤 미래가 기다리든 우린 끝까지 네 편이니까!」',
    choices: [
      {
        label: '모두와 발을 맞추어 신중하게 다리를 건넌다 (확정 보상 · 전원 유대 결속)',
        prob: 1.0,
        covenant: { order: 2 },
        successText: '완벽한 호흡으로 다리를 건너며 체력 16을 회복했습니다.',
        reward: { heal: 16 }
      },
      {
        label: '[주사위 판정: 합계 11 이상] 차원 도약을 감행해 왕좌의 비밀 금고를 연다',
        diceCheck: { targetSum: 11 },
        covenant: { chaos: 3 },
        successText: '기적적인 확률 돌파! 희귀 유물 + 갬빗 토큰 +2 + 골드 90G 획득!',
        failText: '차원의 틈에 스쳐 체력 12를 잃었습니다.',
        reward: { relic: true, gambitTokens: 2, gold: 90 },
        penalty: { damage: 12 }
      }
    ]
  }
];

export const ENDINGS = {
  rift_sealer: {
    id: 'rift_sealer',
    portraitId: 'elysia',
    title: '진 엔딩: 별빛 왕관의 구원자 (The Rift Sealer)',
    subtitle: '질서·혼돈·심연의 균형을 이루고 여제 엘리시아까지 구원한 전설의 지휘관',
    prose:
      '여제 엘리시아가 무릎을 꿇자, 하늘을 찢던 대균열이 잿빛 왕관 위로 쏟아져 내렸습니다.\n\n당신은 어느 한쪽의 극단에도 치우치지 않은 삼위일체의 균형으로 왕관의 저주를 정화했고, 천 년의 고독에 갇혀 있던 엘리시아의 손마저 따뜻하게 잡아 일으켰습니다.\n발렌티아 대륙에는 다시는 재가 내리지 않는 찬란한 봄이 찾아왔습니다.'
  },
  dawn_coronation: {
    id: 'dawn_coronation',
    portraitId: 'seraphina',
    title: '엔딩 I: 여명의 대관식 (Coronation of Dawn)',
    subtitle: '불변의 질서와 신성한 율법으로 왕국을 재건한 성군',
    prose:
      '잿빛 왕관의 검은 가시가 황금빛 월계수로 변모했습니다. 당신은 무너진 대성당과 변경의 성채들을 하나의 율법 아래 통합했고, 성전기사단과 수녀들의 축복 속에서 새로운 황금기를 열었습니다.'
  },
  wandering_ember: {
    id: 'wandering_ember',
    portraitId: 'lilithbelle',
    title: '엔딩 II: 별빛 유랑단 (Wandering Starlight)',
    subtitle: '왕관을 해체하고 운명의 주사위를 세상에 해방한 자유인',
    prose:
      '당신은 모두가 갈망하던 잿빛 왕관을 산산조각 내어 밤하늘의 별빛으로 되돌려 보냈습니다.\n\n정해진 운명도, 낡은 율법도 사라진 대륙 위에서 당신은 소녀들과 함께 자유로운 모험의 돛을 올렸습니다.'
  },
  abyssal_sovereign: {
    id: 'abyssal_sovereign',
    portraitId: 'isolde',
    title: '엔딩 III: 진홍과 심연의 옥좌 (Sovereign of Crimson)',
    subtitle: '대균열의 권능을 장악하고 새로운 차원의 패자가 된 군주',
    prose:
      '왕관을 머리에 쓰는 순간, 칠흑과 진홍의 오라가 왕좌의 홀을 가득 메웠습니다.\n\n당신은 균열 너머의 무한한 마력을 발렌티아와 융합시켰고, 가장 충성스러운 소녀들과 함께 새로운 세계의 절대 군주로 군림했습니다.'
  }
};
