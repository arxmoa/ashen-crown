export const ACTS = [
  {
    act: 1,
    name: '1막: 잿빛 변경 (Ashen Frontier)',
    subtitle: '천 년 전 대균열의 파편이 비처럼 내린 변방의 폐허 성채'
  },
  {
    act: 2,
    name: '2막: 침묵의 대성당 (Cathedral of Silence)',
    subtitle: '질서의 교단이 금지된 에테르 성물을 봉인한 거대 수도원'
  },
  {
    act: 3,
    name: '3막: 균열의 왕좌 (Throne of the Rift)',
    subtitle: '하늘의 균열과 맞닿은 잿빛 왕관의 심장부'
  }
];

export const STORY_EVENTS = [
  {
    id: 'fallen_star_altar',
    act: 1,
    scene: 'altar',
    title: '추락한 성간 함선의 제단',
    prose:
      '숲의 덩굴에 뒤덮인 고대 금속 잔해 위로 푸른 에테르 불꽃이 일렁입니다. 천 년 전 [RIFT GAMBIT]의 항해사들이 남긴 항법 코어가 룬 제단으로 변모해 맥동하고 있습니다.\n\n제단 중앙의 봉인된 성물함과 뼈주사위가 당신의 손길을 기다립니다.',
    choices: [
      {
        label: '질서의 기도문으로 코어를 안정화하고 성물함을 회수한다 (확정 보상 · 연쇄 서사 개방)',
        prob: 1.0,
        covenant: { order: 2 },
        successText: '고대 장치가 금빛을 내뿜으며 상처를 치유하고 [봉인된 별의 성물함]을 건넸습니다.',
        reward: { heal: 14, gold: 25, grantFlag: 'star_reliquary_1' }
      },
      {
        label: '[주사위 판정: 합계 10 이상] 운명의 주사위를 굴려 과충전 마력을 흡수한다',
        diceCheck: { targetSum: 10 },
        covenant: { chaos: 2 },
        successText: '주사위가 완벽한 공명을 일으켰습니다! 희귀 유물과 갬빗 토큰을 손에 넣습니다.',
        failText: '역류한 에테르가 갑주를 태웠습니다! 체력 9를 잃었지만 혼돈의 깨달음을 얻습니다.',
        reward: { relic: true, gambitTokens: 1 },
        penalty: { damage: 9 }
      },
      {
        label: '[출신: 균열 관측소] 항법 비석의 좌표를 해독해 카시안의 블랙박스를 추출한다',
        requiresFlag: 'rift_scholar',
        prob: 1.0,
        covenant: { chaos: 1, order: 1 },
        successText: '고대 항해사 카시안의 첫 번째 항해 기록과 갬빗 토큰 +2를 확보했습니다!',
        reward: { gambitTokens: 2, gold: 45, grantFlag: 'cassian_log_1' }
      },
      {
        label: '심연의 균열을 열어 금단의 힘을 취한다 (성공률 60%)',
        prob: 0.6,
        covenant: { abyss: 3 },
        successText: '어둠 속에서 왕관의 전리품과 막대한 금화를 끌어올렸습니다!',
        failText: '균열의 속삭임이 정신을 잠식합니다. 잿빛 망령의 저주 카드가 덱에 스며듭니다.',
        reward: { gold: 75, cardId: 'abyssal_pact' },
        penalty: { curseId: 'curse_ash', damage: 5 }
      }
    ]
  },
  {
    id: 'weeping_pilgrim',
    act: 1,
    scene: 'mirror',
    title: '잿빛 면사포의 순례자',
    prose:
      '무너진 성문 앞에서 눈을 가린 순례자가 검은 천칭을 들고 서 있습니다.\n"왕관을 향하는 자여, 당신의 여정은 어떤 무게를 지녔습니까? 은빛 거울 조각을 받아들이시겠습니까?"',
    choices: [
      {
        label: '금화 30G를 바치고 덱의 불필요한 카드 1장을 정화한다',
        requiresGold: 30,
        prob: 1.0,
        covenant: { order: 1 },
        successText: '순례자가 촛불로 당신의 기억 속 잡념을 태워 없앴습니다. 덱이 한층 날카로워졌습니다.',
        reward: { gold: -30, purgeCard: true }
      },
      {
        label: '[출신: 몰락 성채의 서자] 왕실 인장 반지를 내보이며 군자금을 징발한다',
        requiresFlag: 'noble_blood',
        prob: 1.0,
        covenant: { order: 2 },
        successText: '순례자가 깊이 고개를 숙이며 옛 왕가의 비밀 금고 열쇠와 금화 70G를 바쳤습니다.',
        reward: { gold: 70, heal: 10 }
      },
      {
        label: '은빛 거울 파편을 품에 넣고 순례자와 주사위 내기를 벌인다 (성공률 65%)',
        prob: 0.65,
        covenant: { chaos: 2 },
        successText: '거울 파편이 빛나며 금화 60G와 최대 체력 +6을 부여했습니다! (거울 연쇄 개방)',
        failText: '주사위가 잿빛 면으로 멈췄습니다. 금화 20G를 잃었지만 거울 파편은 남았습니다.',
        reward: { gold: 60, maxHp: 6, grantFlag: 'silver_mirror_1' },
        penalty: { gold: -20 }
      }
    ]
  },
  {
    id: 'ash_smuggler_camp',
    act: 1,
    scene: 'altar',
    title: '잿빛 협곡의 밀수상단',
    prose:
      '무너진 성벽 아래 은밀한 모닥불 주위로 암시장 상인들이 모여 있습니다. 그들은 교단의 눈을 피해 전장의 유물과 금지된 비약을 거래하고 있습니다.',
    choices: [
      {
        label: '[출신: 잿빛 길드의 탈영병] 길드 암호를 대고 전리품을 무상으로 챙긴다',
        requiresFlag: 'guild_shadow',
        prob: 1.0,
        covenant: { abyss: 1, chaos: 1 },
        successText: '옛 동료들이 반갑게 웃으며 희귀 유물 1개와 금화 35G를 건넸습니다!',
        reward: { relic: true, gold: 35 }
      },
      {
        label: '금화 55G를 지불하고 무작위 고대 유물을 구매한다',
        requiresGold: 55,
        prob: 1.0,
        covenant: { chaos: 1 },
        successText: '밀수품 상자 속에서 진귀한 성물을 발견했습니다!',
        reward: { gold: -55, relic: true }
      },
      {
        label: '상단을 기습해 전리품을 탈취한다 (성공률 55%)',
        prob: 0.55,
        covenant: { abyss: 2 },
        successText: '전광석화 같은 기습으로 금화 85G를 손에 넣었습니다!',
        failText: '경비병의 석궁에 맞아 체력 10을 잃었습니다.',
        reward: { gold: 85 },
        penalty: { damage: 10 }
      }
    ]
  },

  // Act 2 Events & Chain Continuations
  {
    id: 'star_reliquary_decode',
    act: 2,
    scene: 'cathedral',
    requiresFlag: 'star_reliquary_1',
    title: '[연쇄 서사] 별의 성물함 공명',
    prose:
      '1막에서 회수한 [봉인된 별의 성물함]이 침묵의 대성당 성가대 홀에 들어서자 강렬한 푸른빛으로 진동합니다. 성물함 표면의 룬 문자가 열쇠 구멍을 드러냅니다.',
    choices: [
      {
        label: '[주사위 판정: 합계 11 이상] 성물함의 삼중 자물쇠를 해독한다',
        diceCheck: { targetSum: 11 },
        covenant: { order: 2, chaos: 1 },
        successText: '성물함이 열리며 천 년 전 함대의 유물과 최대 체력 +10을 부여했습니다!',
        failText: '자물쇠가 굳게 닫히며 에테르 충격을 방출했습니다. 체력 8 감소.',
        reward: { relic: true, maxHp: 10, grantFlag: 'star_reliquary_2' },
        penalty: { damage: 8 }
      },
      {
        label: '심연의 피로 봉인을 강제 파쇄한다 (확정 보상)',
        prob: 1.0,
        covenant: { abyss: 3 },
        successText: '검은 불꽃이 봉인을 녹였습니다. [심연의 밀약] 카드와 65G를 획득했습니다!',
        reward: { cardId: 'abyssal_pact', gold: 65, grantFlag: 'star_reliquary_2' }
      }
    ]
  },
  {
    id: 'cathedral_library',
    act: 2,
    scene: 'cathedral',
    title: '침묵의 금서고',
    prose:
      '수천 권의 양피지가 쇠사슬에 묶여 있는 대성당 지하 서고입니다. 중앙 독서대에는 대주교의 인장이 찍힌 [성계의 모루] 비급과 금단의 연대기가 놓여 있습니다.',
    choices: [
      {
        label: '[출신: 파문 필경사] 숨겨진 여백의 암호를 해독해 금단의 유물을 찾는다',
        requiresFlag: 'heretic_scribe',
        prob: 1.0,
        covenant: { abyss: 2, order: 1 },
        successText: '당신만이 읽을 수 있는 필사본 뒤편에서 고대 성물과 카시안의 기록을 발견했습니다!',
        reward: { relic: true, gold: 40, grantFlag: 'cassian_log_1' }
      },
      {
        label: '대주교의 인장을 해독해 [성계의 모루] 카드를 습득한다 (성공률 75%)',
        prob: 0.75,
        covenant: { order: 2 },
        successText: '정교한 룬 해독에 성공해 희귀 권능 카드를 덱에 추가했습니다.',
        failText: '경보 마법진이 작동해 감시자의 화살을 맞았습니다. 체력 8 감소.',
        reward: { cardId: 'celestial_anvil' },
        penalty: { damage: 8 }
      },
      {
        label: '금서고의 봉인을 찢고 혼돈의 지식을 탐닉한다 (성공률 60%)',
        prob: 0.6,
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
    title: '거울의 고해소',
    prose:
      '은빛 수은 거울 속에 또 다른 당신이 서 있습니다. 거울 속 그림자는 왕관을 쓴 채 비웃으며 손을 내밉니다.\n"네 안의 심연을 인정하라. 그러면 아무도 막을 수 없는 힘을 주마."',
    choices: [
      {
        label: '거울을 산산조각 내고 신념을 지킨다 (확정 보상)',
        prob: 1.0,
        covenant: { order: 2 },
        successText: '거울 파편이 빛으로 승화하며 최대 체력 +8과 체력 16 회복을 부여합니다.',
        reward: { maxHp: 8, heal: 16 }
      },
      {
        label: '그림자와 영혼을 교환한다 (성공률 70%)',
        prob: 0.7,
        covenant: { abyss: 3 },
        successText: '심연의 권능이 혈관에 흐릅니다! 희귀 유물과 55 골드를 얻었습니다.',
        failText: '영혼의 절반이 잠식되어 체력 12를 잃었습니다.',
        reward: { relic: true, gold: 55 },
        penalty: { damage: 12 }
      }
    ]
  },

  // Act 3 Events & Chain Finale
  {
    id: 'cassian_final_beacon',
    act: 3,
    scene: 'throne',
    requiresFlag: 'cassian_log_1',
    title: '[연쇄 서사] 항해사 카시안의 마지막 봉화',
    prose:
      '균열의 왕좌 직전, 천 년 전 함장 카시안이 남긴 홀로그램 유언장이 허공에 투영됩니다.\n"후대의 계승자여, 왕관은 왕좌가 아니라 균열을 닫는 열쇠다. 세 가지 성약의 균형을 기억하라!"',
    choices: [
      {
        label: '카시안의 유언을 받아들여 삼위일체 균형을 조율한다 (질서+1, 혼돈+1, 심연+1)',
        prob: 1.0,
        covenant: { order: 1, chaos: 1, abyss: 1 },
        successText: '세 성약의 빛이 왕관과 공명하며 체력 20 회복 및 갬빗 토큰 +2를 부여합니다!',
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
    title: '균열 위의 유리 다리',
    prose:
      '왕좌로 이어지는 마지막 심연 위, 허공에 떠 있는 룬 주사위 다리가 길을 가로막습니다. 한 걸음마다 과거 [RIFT GAMBIT]의 환영들이 속삭입니다.',
    choices: [
      {
        label: '신중하게 룬의 법칙을 밟아 건넌다 (성공률 85%)',
        prob: 0.85,
        covenant: { order: 2 },
        successText: '안전하게 다리를 건너며 전열을 재정비했습니다. 체력 15 회복.',
        failText: '발판이 무너져 체력 7을 잃었습니다.',
        reward: { heal: 15 },
        penalty: { damage: 7 }
      },
      {
        label: '[주사위 판정: 합계 12 이상] 차원 도약을 감행해 왕좌의 비밀 금고를 연다',
        diceCheck: { targetSum: 12 },
        covenant: { chaos: 3 },
        successText: '기적적인 확률 돌파! 희귀 유물 + 갬빗 토큰 +2 + 골드 90G 획득!',
        failText: '차원의 틈에 휩쓸려 체력 14를 잃었습니다.',
        reward: { relic: true, gambitTokens: 2, gold: 90 },
        penalty: { damage: 14 }
      }
    ]
  }
];

export const ENDINGS = {
  rift_sealer: {
    id: 'rift_sealer',
    title: '진 엔딩: 균열의 봉인자 (The Rift Sealer)',
    subtitle: '질서·혼돈·심연의 삼위일체 균형을 이룬 전설의 계승자',
    prose:
      '찬탈자 아우렐리우스가 무릎을 꿇자, 하늘을 찢던 대균열이 잿빛 왕관 위로 쏟아져 내렸습니다.\n\n당신은 어느 한쪽의 극단에도 치우치지 않은 채 질서의 율법, 혼돈의 가능성, 심연의 고독을 모두 하나로 엮어냈습니다. 천 년 전 [RIFT GAMBIT]의 항해사들이 꿈꾸었던 진정한 봉인이 완성되었고, 발렌티아 대륙에는 다시는 재가 내리지 않는 새벽이 밝아왔습니다.'
  },
  dawn_coronation: {
    id: 'dawn_coronation',
    title: '엔딩 I: 여명의 대관식 (Coronation of Dawn)',
    subtitle: '불변의 질서와 신성한 율법으로 왕국을 재건한 성군',
    prose:
      '잿빛 왕관의 검은 가시가 황금빛 월계수로 변모했습니다. 당신은 무너진 대성당과 변경의 성채들을 하나의 율법 아래 통합했습니다.\n\n비록 균열의 불씨는 왕좌 깊은 곳에 봉인되어 남아 있으나, 당신이 세운 철벽의 기사단과 공정한 천칭이 있는 한 왕국의 평화는 흔들리지 않을 것입니다.'
  },
  wandering_ember: {
    id: 'wandering_ember',
    title: '엔딩 II: 유랑하는 불꽃 (Wandering Ember)',
    subtitle: '왕관을 부수고 운명의 주사위를 세상에 해방한 자유인',
    prose:
      '당신은 모두가 갈망하던 잿빛 왕관을 망설임 없이 산산조각 냈습니다.\n\n왕좌도, 정해진 운명도 사라진 대륙 위로 수많은 에테르 불꽃이 흩어졌습니다. 이제 누구도 신탁이나 율법에 얽매이지 않고 스스로의 주사위를 던져 미래를 개척할 것입니다. 당신은 이름 없는 유랑자가 되어 다음 모험을 향해 걸음을 옮겼습니다.'
  },
  abyssal_sovereign: {
    id: 'abyssal_sovereign',
    title: '엔딩 III: 심연의 왕좌 (Sovereign of the Abyss)',
    subtitle: '대균열의 어둠을 집어삼키고 새로운 차원의 군주가 된 자',
    prose:
      '왕관을 머리에 쓰는 순간, 칠흑 같은 심연의 날개가 등 뒤에서 펼쳐졌습니다.\n\n당신은 균열을 닫는 대신 그 너머의 무한한 차원을 발렌티아와 융합시켰습니다. 잿빛 하늘 아래 모든 망령과 성물이 당신의 옥좌 앞에 무릎을 꿇었으며, 이제 당신의 한마디가 곧 새로운 세계의 물리 법칙이 되었습니다.'
  }
};
