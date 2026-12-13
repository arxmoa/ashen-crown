// 2D Bishoujo Companion & Heroine Bond Roster (3-Stage Bond Scenes, Affection Reactions, Assist Powers & Endings)

export const HEROINES = {
  seraphina: {
    id: 'seraphina',
    name: '세라피나',
    title: '백은의 성전기사단장',
    archetype: '고결한 쿨뷰티 기사',
    preferredAxis: 'order',
    assistName: '성광의 수호진',
    assistDesc: '전투 지원: 방어도 +14 및 체력 5 회복',
    affectionLines: {
      1: {
        expression: 'neutral',
        greeting: '「지휘관님, 오늘도 기사단의 규율과 전열을 흐트러뜨리지 않겠습니다.」',
        monologue: '백은의 갑주 아래 단단히 다잡은 세라피나의 자세에서 성전기사단장의 위엄이 느껴진다.'
      },
      2: {
        expression: 'smile',
        greeting: '「지휘관님과 함께라면… 이상하게도 마음이 차분해지고 용기가 솟아요.」',
        monologue: '아까보다 부드러워진 세라피나의 시선이 내 걸음을 따라온다. 조금씩 거리가 좁혀지고 있다.'
      },
      3: {
        expression: 'blush',
        greeting: '「저, 저기… 혹시 지금 저를 바라보신 건가요? 아직은 조금… 부끄러운데요.」',
        monologue: '평소의 침착함을 잃고 귀끝까지 붉힌 세라피나의 모습에 나도 모르게 미소가 번진다.'
      },
      4: {
        expression: 'blush',
        greeting: '「단장님… 아니, 이제는 이름만으로 불러주셔도 괜찮아요. 당신 곁이 제일 따뜻하니까요.」',
        monologue: '세라피나가 내 소매 끝을 살짝 맞잡은 채 조심스럽게 속삭인다. 이젠 서로를 향한 마음이 숨겨지지 않는다.'
      },
      5: {
        expression: 'awakened',
        greeting: '「왕관도, 율법도, 세계의 운명도… 세라피나의 모든 것은 오직 당신을 위해 존재해요.」',
        monologue: '가장 깊은 신뢰와 사랑이 담긴 세라피나의 눈빛 앞에서, 어떤 시련이 와도 끝까지 함께하겠다고 다짐한다.'
      }
    },
    endingTitle: '히로인 트루 엔딩: 백은의 맹세와 영원한 서약',
    endingSubtitle: '세라피나와 함께 왕국의 새벽을 맞이한 기사단장의 연인',
    endingProse:
      '대균열의 폭풍이 잦아든 왕좌의 테라스 위로 첫 햇살이 비쳤습니다.\n\n갑주를 벗고 순백의 드레스를 입은 세라피나가 당신의 손을 두 손으로 감싸 쥐었습니다.\n「이제는 성녀로서도, 기사단장으로서도 아닌… 그저 한 사람의 여자로서 당신 곁에 머물고 싶어요. 허락해 주시겠어요?」\n발렌티아의 종소리가 울려 퍼지는 가운데, 두 사람의 서약은 새로운 시대의 전설이 되었습니다.',
    bondScenes: [
      {
        stage: 1,
        title: '달빛 아래의 검술 연무',
        expression: 'blush',
        prose:
          '야영지의 모닥불이 사그라들 무렵, 세라피나가 홀로 은검을 닦고 있습니다. 당신이 따뜻한 차를 건네자 그녀의 귀끝이 살짝 붉어집니다.',
        quote: '「고, 고마워요… 모두가 저를 완벽한 성녀라고 부르지만, 사실은 저도 가끔은 무서워질 때가 있어요.」',
        choices: [
          {
            label: '「무리하지 마. 네가 흔들릴 땐 내가 방패가 되어줄게.」 (호감도 +2 · 질서 +1)',
            affection: 2,
            covenant: { order: 1 },
            reply: '「…그런 말을 그렇게 진지하게 하시면, 기사단장으로서 체면이 서지 않잖아요… 바보.」 (호감도 대폭 상승!)'
          },
          {
            label: '「함께 검을 맞대며 내일의 전술을 점검하자.」 (호감도 +1 · 체력 +8)',
            affection: 1,
            heal: 8,
            reply: '「네! 당신과 호흡을 맞추면 어떤 강적도 두렵지 않아요.」'
          }
        ]
      },
      {
        stage: 2,
        title: '성녀의 비밀 리본',
        expression: 'smile',
        prose:
          '세라피나가 아끼던 붉은 리본을 당신의 소매에 조심스레 묶어줍니다. 은은한 백합 향기가 밤바람을 타고 스며듭니다.',
        quote: '「이건 제 행운의 부적이에요. 반드시 무사히 제 곁으로 돌아오겠다는 약속… 잊지 마세요.」',
        choices: [
          {
            label: '그녀의 손을 잡고 이마에 가볍게 입을 맞춘다 (호감도 +2 · 최대 체력 +6)',
            affection: 2,
            maxHp: 6,
            reply: '「앗…! 지, 지금 반칙이에요… 심장이 터질 것 같잖아요…」 (세라피나와의 유대가 깊어졌습니다!)'
          }
        ]
      },
      {
        stage: 3,
        title: '은빛 갑주 아래 숨겨진 고백',
        expression: 'awakened',
        prose:
          '결전을 앞둔 새벽, 성채 옥상에서 바람을 맞던 세라피나가 뒤를 돌아보며 눈부신 확신과 수줍음이 뒤섞인 표정으로 당신을 바라봅니다.',
        quote: '「전쟁이 끝나도, 왕관이 어디에 놓이든… 제 시선이 향하는 곳은 언제나 당신뿐이에요. 이제 숨기지 않을래요.」',
        choices: [
          {
            label: '「나 역시 언제나 네 곁에 있을게, 세라피나.」 (호감도 +2 · 최대 체력 +8 · 질서 +1)',
            affection: 2,
            maxHp: 8,
            covenant: { order: 1 },
            reply: '「…사랑해요. 세상의 어떤 성검보다도 단단한 마음으로 당신을 지킬게요!」'
          }
        ]
      }
    ]
  },

  lilithbelle: {
    id: 'lilithbelle',
    name: '리리스벨',
    title: '별빛의 비전 마도사',
    archetype: '장난기 많은 천재 마녀',
    preferredAxis: 'chaos',
    assistName: '별무리 확률 폭풍',
    assistDesc: '전투 지원: 주사위 재굴림 + AP +1 + 카드 2장 드로우',
    affectionLines: {
      1: {
        expression: 'smile',
        greeting: '「후훗, 천재 비전 마도사 리리스벨 님이 함께해주니 운이 좋지?」',
        monologue: '모자 챙 아래 반짝이는 리리스벨의 눈동자가 다음 실험거리를 찾듯 호기심으로 빛난다.'
      },
      2: {
        expression: 'smile',
        greeting: '「어라, 또 내 얘기 하려던 거 아니야? 요즘 네 눈빛이 자꾸 나한테 멈추는걸?」',
        monologue: '장난스러운 웃음 속에서도 리리스벨의 목소리가 한층 가볍고 친근하게 울린다.'
      },
      3: {
        expression: 'blush',
        greeting: '「흥, 네가 그렇게 가까이 오면… 마력 계산이 빗나가버리잖아, 바보야.」',
        monologue: '늘 여유롭던 마녀가 시선을 살짝 피하며 뺨을 붉히는 모습이 의외로 사랑스럽다.'
      },
      4: {
        expression: 'blush',
        greeting: '「다른 사람한테는 절대 안 보여주는 특별 마법인데… 네 옆에만 있으면 자꾸 쓰게 돼.」',
        monologue: '별빛 가루가 흩날리는 밤공기 속에서 리리스벨의 손끝이 내 손등을 스치듯 닿는다.'
      },
      5: {
        expression: 'awakened',
        greeting: '「모든 확률을 다 합쳐도 네가 내 곁에 있는 기적엔 못 미쳐. 영원히 내 곁에 있어줘!」',
        monologue: '천재 마녀의 모든 계산이 단 한 사람—나를 향한 진심으로 귀결되고 있다.'
      }
    },
    endingTitle: '히로인 트루 엔딩: 별빛 마녀와 끝없는 여행',
    endingSubtitle: '리리스벨과 함께 운명의 주사위를 굴리며 세계를 누비는 연인',
    endingProse:
      '잿빛 왕관을 해체해 하늘의 별자리로 되돌려 보낸 뒤, 리리스벨은 뾰족한 마녀 모자를 눌러쓰며 장난스럽게 윙크했습니다.\n\n「자, 다음엔 어느 차원의 카지노와 유적을 털러 갈까? 내 곁에 있는 한 네 인생에 지루할 틈은 절대 없을 테니까 각오해!」\n그녀가 당신의 팔짱을 꼭 끼자, 밤하늘의 은하수가 두 사람의 발걸음을 축복하듯 쏟아져 내렸습니다.',
    bondScenes: [
      {
        stage: 1,
        title: '마녀의 심야 점성술',
        expression: 'smile',
        prose:
          '천막 안에 둥둥 떠다니는 에테르 주사위 사이에서 리리스벨이 턱을 괸 채 당신을 빤히 바라봅니다.',
        quote: '「있지, 내 수정구슬이 그러는데… 네 운명의 짝이 바로 눈앞에 있는 천재 미소녀 마도사라지 뭐야?」',
        choices: [
          {
            label: '「수정구슬이 아주 정확하네. 오늘 밤은 너랑만 있을게.」 (호감도 +2 · 혼돈 +1)',
            affection: 2,
            covenant: { chaos: 1 },
            reply: '「으엣?! 잠깐, 평소엔 받아치지도 못하면서 갑자기 직구를 던지면 내가 당황하잖아…!」'
          },
          {
            label: '「주사위 확률 계산법이나 마저 가르쳐줘.」 (호감도 +1 · 갬빗 토큰 +1)',
            affection: 1,
            gambitTokens: 1,
            reply: '「흥, 낭만이라곤 없는 제자라니까~ 자, 특별 보너스 갬빗 토큰이야!」'
          }
        ]
      },
      {
        stage: 2,
        title: '별빛 망토 속의 비밀',
        expression: 'blush',
        prose:
          '쌀쌀한 밤공기를 핑계로 리리스벨이 자신의 커다란 별빛 망토 안으로 당신을 끌어당깁니다.',
        quote: '「추워서 그러는 거 아니거든? 그냥… 네 심장 소리가 가까이서 듣고 싶었을 뿐이야.」',
        choices: [
          {
            label: '망토 속에서 그녀의 어깨를 감싸 안는다 (호감도 +2 · 갬빗 토큰 +1)',
            affection: 2,
            gambitTokens: 1,
            reply: '「…바보. 이러면 마력 제어가 안 되잖아… 조금만 더 이대로 있자.」'
          }
        ]
      },
      {
        stage: 3,
        title: '확률마저 포기한 단 하나의 진심',
        expression: 'awakened',
        prose:
          '유성우가 쏟아지는 밤하늘 아래, 리리스벨이 처음으로 장난기를 거두고 진지하고도 달콤한 미소로 당신을 마주 봅니다.',
        quote: '「수백만 번의 확률 시뮬레이션을 돌려봤지만… 네 옆에 서는 것보다 완벽한 답은 없었어.」',
        choices: [
          {
            label: '「나도 수백만 번을 다시 태어나도 너를 고를 거야.」 (호감도 +2 · 갬빗 토큰 +2 · 혼돈 +1)',
            affection: 2,
            gambitTokens: 2,
            covenant: { chaos: 1 },
            reply: '「…치사해. 그런 말 하면 마녀 체면이고 뭐고 다 녹아버리잖아… 완전 좋아해!」'
          }
        ]
      }
    ]
  },

  ayame: {
    id: 'ayame',
    name: '아야메',
    title: '잿빛 월하의 호위무사',
    archetype: '과묵한 헌신형 쿨데레',
    preferredAxis: 'abyss',
    assistName: '월하 일섬 · 그림자 베기',
    assistDesc: '전투 지원: 방어 무시 18 피해 + 적 중독 4 부여',
    affectionLines: {
      1: {
        expression: 'neutral',
        greeting: '「…주변 경계는 마쳤습니다. 명령만 내려주십시오.」',
        monologue: '그림자처럼 고요히 서 있는 아야메의 기척에서 흔들림 없는 호위무사의 절도가 느껴진다.'
      },
      2: {
        expression: 'neutral',
        greeting: '「…오늘 밤 바람이 차갑습니다. 무리하지 마십시오.」',
        monologue: '무뚝뚝한 말투 속에도 나를 걱정하는 아야메의 세심한 배려가 조용히 스며 있다.'
      },
      3: {
        expression: 'blush',
        greeting: '「…그렇게 가까이 오시면, 검을 쥔 손끝이 떨려옵니다. …이상하군요.」',
        monologue: '언제나 침착하던 아야메의 시선이 흔들리며 붉은 눈동자가 살짝 내려앉는다.'
      },
      4: {
        expression: 'blush',
        greeting: '「…당신을 지키는 일은 이제 의무가 아닙니다. 제 마음이 원하는 일입니다.」',
        monologue: '아야메가 나직이 건네는 고백에 밤바람마저 숨을 죽인 듯 고요해진다.'
      },
      5: {
        expression: 'smile',
        greeting: '「…당신이 계신 곳이라면 어디든 좋습니다. 제 칼도, 제 마음도 모두 당신 것입니다.」',
        monologue: '마침내 마음을 활짝 연 아야메의 은은한 미소가 어둠 속 달빛보다 환하게 빛난다.'
      }
    },
    endingTitle: '히로인 트루 엔딩: 달빛 아래 피어난 붉은 동백',
    endingSubtitle: '아야메의 검이 칼집에 잠들고 평온한 일상을 함께하는 연인',
    endingProse:
      '모든 그림자가 걷힌 호숫가의 작은 정원. 아야메는 처음으로 검은 복면과 단도를 내려놓고 붉은 동백꽃 비녀를 꽂은 채 미소 지었습니다.\n\n「당신을 지키는 것이 제 삶의 전부였습니다. 하지만 이제는… 당신의 곁에서 함께 웃고, 함께 늙어가고 싶습니다.」\n조용히 맞잡은 두 손 위로 맑은 달빛이 내려앉았습니다.',
    bondScenes: [
      {
        stage: 1,
        title: '지붕 위의 경계 근무',
        expression: 'neutral',
        prose:
          '달빛이 비치는 성벽 위, 아야메가 무릎을 모으고 앉아 밤하늘을 경계하고 있습니다. 당신이 다가가자 그녀가 조용히 곁자리를 내어줍니다.',
        quote: '「…잠이 오지 않으십니까. 제가 자장가 대신 옛 동방의 전설이라도 들려드릴까요.」',
        choices: [
          {
            label: '「네 목소리라면 금방 잠들 수 있을 것 같아.」 (호감도 +2 · 심연 +1)',
            affection: 2,
            covenant: { abyss: 1 },
            reply: '「…놀리지 마십시오. 얼굴이 뜨거워져서… 적의 기척을 놓칠 뻔했습니다.」'
          },
          {
            label: '「단검 손질하는 법을 보여줘.」 (호감도 +1 · 금화 +25G)',
            affection: 1,
            gold: 25,
            reply: '「예. 그리고 정찰 중에 발견한 옛 금화 주머니도 드리지요.」'
          }
        ]
      },
      {
        stage: 2,
        title: '붉은 매듭의 맹세',
        expression: 'blush',
        prose:
          '아야메가 자신의 머리카락을 묶던 붉은 매듭 끈을 풀어 당신의 손목에 정성껏 감아줍니다.',
        quote: '「동방에서는… 가장 소중한 사람에게 자신의 매듭을 건넵니다. 제 모든 것을 당신께 바칩니다.」',
        choices: [
          {
            label: '그녀의 뺨을 어루만지며 평생 곁에 있겠다고 맹세한다 (호감도 +2 · 체력 +12)',
            affection: 2,
            heal: 12,
            reply: '「…네. 죽음이 갈라놓을 때까지, 아니 그 너머에서도 당신의 그림자가 되겠습니다.」'
          }
        ]
      },
      {
        stage: 3,
        title: '동백꽃이 피어난 밤의 약속',
        expression: 'smile',
        prose:
          '아야메가 품속에서 조심스럽게 붉은 동백꽃 한 송이를 꺼내 당신의 가슴에 꽂아줍니다. 흔들림 없던 검객의 눈동자가 부드럽게 빛납니다.',
        quote: '「전에는 칼을 쥔 손만 알고 있었지만… 지금은 당신의 손을 잡는 법을 배웠습니다. 놓지 말아 주세요.」',
        choices: [
          {
            label: '아야메의 손을 꼭 잡고 절대 놓지 않겠다고 속삭인다 (호감도 +2 · 최대 체력 +8 · 심연 +1)',
            affection: 2,
            maxHp: 8,
            covenant: { abyss: 1 },
            reply: '「…예. 당신이 계신 곳이라면, 어디든 제 안식처입니다.」'
          }
        ]
      }
    ]
  },

  claire: {
    id: 'claire',
    name: '클레어',
    title: '침묵 성당의 타락 수녀',
    archetype: '자애롭고 위험한 집착의 수녀',
    preferredAxis: 'order',
    assistName: '구원의 성가 · 치유의 빛',
    assistDesc: '전투 지원: 체력 12 회복 + 방어도 +8',
    affectionLines: {
      1: {
        expression: 'smile',
        greeting: '「어머, 오늘도 이곳을 찾아주셨네요. 상처 입은 곳이 있다면 언제든 말씀해 주세요.」',
        monologue: '온화한 미소 뒤로 어딘가 아슬아슬한 기척을 감춘 클레어의 시선이 묘하게 깊다.'
      },
      2: {
        expression: 'smile',
        greeting: '「후훗, 당신의 발소리만 들려도 성당의 종소리가 더 맑게 울리는 것 같아요.」',
        monologue: '클레어가 두 손을 모은 채 다정하게 웃으며 내 곁으로 한 걸음 다가선다.'
      },
      3: {
        expression: 'blush',
        greeting: '「어머나… 당신을 생각하는 것만으로도 기도의 문장이 자꾸 헝클어져 버려요♡」',
        monologue: '수녀 베일 아래로 살짝 붉어진 클레어의 뺨과 촉촉한 눈빛이 시선을 붙든다.'
      },
      4: {
        expression: 'blush',
        greeting: '「이제 저의 구원은 교단이 아니라 당신이에요. 절대 다른 곳으로 눈 돌리지 마세요♡」',
        monologue: '다정함과 집착이 뒤섞인 클레어의 속삭임이 귓가에 선명하게 남는다.'
      },
      5: {
        expression: 'awakened',
        greeting: '「천국도 지옥도 상관없어요. 당신과 함께라면 저는 기꺼이 달콤한 죄인이 될게요♡」',
        monologue: '모든 율법을 넘어 나를 선택한 클레어의 눈동자가 찬란하게 빛나고 있다.'
      }
    },
    endingTitle: '히로인 트루 엔딩: 성녀의 타락과 구원의 기도',
    endingSubtitle: '클레어와 함께 금단의 성당에서 영원한 안식을 나눈 연인',
    endingProse:
      '교단의 모든 율법이 무너진 뒤에도 클레어는 당신만을 위한 성가를 불렀습니다.\n\n「신께서 당신을 용서하지 않으신다면, 제가 기꺼이 신을 버리고 당신과 함께 지옥으로 떨어질게요. 후훗… 농담이에요. 우린 이미 이곳에서 천국을 만들었잖아요?」',
    bondScenes: [
      {
        stage: 1,
        title: '고해소의 속삭임',
        expression: 'smile',
        prose:
          '촛불이 흔들리는 작은 예배당에서 클레어가 두 손을 모은 채 상냥하게 미소 짓습니다.',
        quote: '「어머, 길 잃은 어린 양이 찾아오셨네요. 오늘 저지른 작은 죄라도 저에게만 몰래 고백해 보실래요?」',
        choices: [
          {
            label: '「네가 너무 아름다워서 기도에 집중할 수 없는 죄를 지었어.」 (호감도 +2 · 체력 +10)',
            affection: 2,
            heal: 10,
            reply: '「어머나…! 그런 달콤한 죄라면 매일 밤이라도 고해성사를 해드려야겠네요♡」'
          },
          {
            label: '「교단의 비밀 기록에 대해 알려줘.」 (호감도 +1 · 질서 +1)',
            affection: 1,
            covenant: { order: 1 },
            reply: '「당신의 부탁이라면 금서고의 열쇠라도 훔쳐다 드릴 수 있어요.」'
          }
        ]
      },
      {
        stage: 2,
        title: '수녀 베일 너머의 입맞춤',
        expression: 'blush',
        prose:
          '클레어가 순백의 레이스 베일을 들어 올리며 당신에게 바짝 다가옵니다.',
        quote: '「이제 저의 신앙은 오직 당신 한 사람뿐이에요. 저를… 당신만의 것으로 만들어 주세요.」',
        choices: [
          {
            label: '베일 아래로 다가가 그녀를 깊이 포옹한다 (호감도 +2 · 최대 체력 +6)',
            affection: 2,
            maxHp: 6,
            reply: '「아아… 이 온기, 영원히 놓아주지 않을 거예요…♡」'
          }
        ]
      },
      {
        stage: 3,
        title: '축복받은 타락의 종소리',
        expression: 'awakened',
        prose:
          '새벽 종소리가 울려 퍼지는 예배당에서 클레어가 당신의 목에 작은 묵주를 걸어주며 눈을 반짝입니다.',
        quote: '「이 묵주는 오직 당신만을 묶는 달콤한 족쇄예요. 영원히 제 곁에서만 숨 쉬어 주세요♡」',
        choices: [
          {
            label: '클레어의 기도를 받아들이고 입을 맞춘다 (호감도 +2 · 최대 체력 +8 · 체력 +12)',
            affection: 2,
            maxHp: 8,
            heal: 12,
            reply: '「후훗… 이제 완벽히 우리 둘만의 세상이 되었네요♡」'
          }
        ]
      }
    ]
  },

  noctis: {
    id: 'noctis',
    name: '녹티스',
    title: '방랑 암시장의 여우귀 연금술사',
    archetype: '능글맞은 케모미미 상인',
    preferredAxis: 'chaos',
    assistName: '황금 연금 비약',
    assistDesc: '전투 지원: 금화 +20G + 힘 +2 + 방어도 +8',
    affectionLines: {
      1: {
        expression: 'smile',
        greeting: '「어라, 단골 후보님 오셨네? 좋은 물건은 언제나 발 빠른 사람 차지라구~」',
        monologue: '여우 귀를 쫑긋거리며 주판알을 튕기는 녹티스의 표정에서 상인의 여유가 넘친다.'
      },
      2: {
        expression: 'smile',
        greeting: '「요즘 넌 왠지 그냥 얼굴만 봐도 기분이 좋아지네. 이거 연금술 부작용인가?」',
        monologue: '녹티스가 은빛 꼬리를 살짝 흔들며 거리낌 없이 다가온다.'
      },
      3: {
        expression: 'blush',
        greeting: '「야, 야! 그렇게 빤히 쳐다보면 내 특제 비약이 엉뚱한 색으로 변하잖아…!」',
        monologue: '장난을 치던 녹티스가 갑자기 말을 더듬으며 여우 귀 끝까지 발그레해진다.'
      },
      4: {
        expression: 'blush',
        greeting: '「이봐 단장… 나, 네가 위험해질까 봐 밤에도 꼬리를 말고 잠을 못 잔다구…」',
        monologue: '능글맞은 가면을 벗은 녹티스의 진심 어린 목소리에 마음이 뭉클해진다.'
      },
      5: {
        expression: 'awakened',
        greeting: '「전 세계 황금을 다 줘도 너랑 같이 웃는 시간과는 안 바꿔. 내 평생의 단골이자 연인이야!」',
        monologue: '가장 소중한 보물이 무엇인지 깨달은 녹티스의 눈동자가 별빛처럼 반짝인다.'
      }
    },
    endingTitle: '히로인 트루 엔딩: 황금 여우와 은화 비의 상단',
    endingSubtitle: '녹티스와 함께 대륙 최고의 길드를 일군 파트너',
    endingProse:
      '은빛 여우 꼬리를 살랑이며 장부를 덮은 녹티스가 당신의 무릎 위에 살포시 걸터앉았습니다.\n\n「이봐 단장, 세상 모든 보물을 다 손에 넣었는데도 제일 비싼 건 역시 네 옆자리더라? 계약 기간은… 무기한 종신 계약으로 도장 찍은 거다?」',
    bondScenes: [
      {
        stage: 1,
        title: '여우 상인의 비밀 시음회',
        expression: 'smile',
        prose:
          '보라색 약병이 반짝이는 마차 안에서 녹티스가 여우 귀를 쫑긋거리며 유리잔을 내밉니다.',
        quote: '「단골 고객님만을 위한 특제 에테르 와인이야~ 마시면 행운이 따르지만, 나한테 반해버릴 수도 있다구?」',
        choices: [
          {
            label: '「이미 반했으니까 한 잔 더 따라줘.」 (호감도 +2 · 금화 +35G)',
            affection: 2,
            gold: 35,
            reply: '「꺄악?! 이, 이 녀석이 선수 치기는! 귀가 빨개졌잖아, 책임져!」'
          },
          {
            label: '「귀와 꼬리를 한 번만 쓰다듬게 해줘.」 (호감도 +2 · 혼돈 +1)',
            affection: 2,
            covenant: { chaos: 1 },
            reply: '「흐아앙…! 꼬, 꼬리는 원래 절대 안 보여주는데… 너한테만 특별 허가야…!」'
          }
        ]
      },
      {
        stage: 2,
        title: '종신 파트너 계약서',
        expression: 'blush',
        prose:
          '녹티스가 금박이 수놓인 양피지 계약서를 내밀며 수줍게 시선을 피합니다.',
        quote: '「이익 배분은 5 대 5. 대신… 매일 밤 내 머리 쓰다듬어 주는 조항은 절대 어기면 안 돼!」',
        choices: [
          {
            label: '계약서에 서명하고 그녀의 여우 귀를 부드럽게 쓰다듬는다 (호감도 +2 · 금화 +50G)',
            affection: 2,
            gold: 50,
            reply: '「헤헤… 최고야. 이제부터 네 지갑도, 네 운명도 내가 전부 책임질게!」'
          }
        ]
      },
      {
        stage: 3,
        title: '은빛 꼬리가 전하는 진심',
        expression: 'awakened',
        prose:
          '마차 지붕 위 별빛 아래에서 녹티스가 여우 꼬리를 폭신하게 감싸며 살짝 떨리는 목소리로 말합니다.',
        quote: '「계산기를 두드려 봐도… 너랑 같이 웃는 시간이 세상에서 제일 수지맞는 장사였어.」',
        choices: [
          {
            label: '「평생 이윤 100%를 너에게 줄게, 녹티스.」 (호감도 +2 · 금화 +60G · 혼돈 +1)',
            affection: 2,
            gold: 60,
            covenant: { chaos: 1 },
            reply: '「으윽, 심쿵사할 것 같잖아…! 자, 여기 특별 보너스까지 싹 다 줄게!」'
          }
        ]
      }
    ]
  },

  isolde: {
    id: 'isolde',
    name: '이졸데',
    title: '몰락 왕가의 마지막 황녀',
    archetype: '오만하지만 외로운 츤데레 황녀',
    preferredAxis: 'abyss',
    assistName: '왕가의 칙령 · 진홍의 위엄',
    assistDesc: '전투 지원: 적 취약 2턴 부여 + 피해 14 + 방어도 +8',
    affectionLines: {
      1: {
        expression: 'fierce',
        greeting: '「흥, 짐의 기품을 의심하지 마라. 네가 따라온다면 허락해 주지.」',
        monologue: '당당한 턱선과 진홍빛 시선 뒤에 오랜 고독을 숨긴 황녀 이졸데의 자존심이 엿보인다.'
      },
      2: {
        expression: 'fierce',
        greeting: '「…착각하지 마라. 네가 곁에 있으면 조금 덜 심심할 뿐이니까.」',
        monologue: '말투는 여전히 도도하지만, 이졸데의 목소리에서 경계심이 눈에 띄게 옅어졌다.'
      },
      3: {
        expression: 'blush',
        greeting: '「무, 무엇을 그렇게 뚫어져라 보느냐! …너, 너랑 있으면 왠지 마음이 놓인단 말이다…」',
        monologue: '황녀의 체면을 지키려 애쓰면서도 붉어진 얼굴을 감추지 못하는 모습이 귀여웠다.'
      },
      4: {
        expression: 'blush',
        greeting: '「짐의 곁을 지키는 자는 오직 너뿐이다… 그러니 절대 짐을 두고 먼저 가지 마라.」',
        monologue: '차갑고 높았던 황녀의 성벽이 내 앞에서만큼은 온전히 녹아내리고 있다.'
      },
      5: {
        expression: 'awakened',
        greeting: '「왕관보다 빛나는 건 네가 내 곁에서 웃어주는 순간이야. 이졸데의 모든 것을 네게 바친다.」',
        monologue: '진정한 마음의 왕좌를 내어준 이졸데의 눈빛에 깊은 애정이 담겨 있다.'
      }
    },
    endingTitle: '히로인 트루 엔딩: 진홍빛 왕관의 부활',
    endingSubtitle: '이졸데를 진정한 여제로 복위시키고 나란히 옥좌에 오른 부군',
    endingProse:
      '대관식의 팡파르가 울리는 대성당. 이졸데는 왕관을 쓰기 직전, 모두의 앞에서 당신을 돌아보며 붉어진 얼굴로 선언했습니다.\n\n「짐의 곁에 설 자격이 있는 자는 오직 이 사람뿐이다! 그러니… 평생 짐의 손을 놓지 말도록 해, 바보야!」',
    bondScenes: [
      {
        stage: 1,
        title: '폐허 왕궁의 홍차 시간',
        expression: 'fierce',
        prose:
          '부서진 테라스에서 이졸데가 금테 찻잔을 들고 짐짓 도도한 표정을 짓고 있습니다.',
        quote: '「흥, 감히 짐에게 말을 걸다니 배짱도 좋구나. …뭐, 네가 바친 홍차 향기만큼은 합격점을 주지.」',
        choices: [
          {
            label: '「황녀님의 미소가 홍차보다 훨씬 달콤합니다.」 (호감도 +2 · 심연 +1)',
            affection: 2,
            covenant: { abyss: 1 },
            reply: '「무, 무엄하다! 평민 주제에 그런 느끼한 대사를…! (얼굴이 새빨개진다)」'
          },
          {
            label: '「왕가 재건의 계획을 함께 세우자.」 (호감도 +1 · 질서 +1)',
            affection: 1,
            covenant: { order: 1 },
            reply: '「좋아! 짐의 지략과 너의 무력이 합쳐지면 왕좌 탈환은 시간문제야!」'
          }
        ]
      },
      {
        stage: 2,
        title: '왕관보다 소중한 것',
        expression: 'blush',
        prose:
          '폭풍우가 몰아치는 밤, 이졸데가 당신의 소매 끝을 꼭 붙잡은 채 작은 목소리로 중얼거립니다.',
        quote: '「사실은… 왕좌 같은 거 없어도 돼. 네가 내 곁에만 있어준다면, 난 그걸로 충분하니까…」',
        choices: [
          {
            label: '「왕좌도, 네 행복도 내가 전부 되찾아줄게.」 (호감도 +2 · 갬빗 토큰 +1)',
            affection: 2,
            gambitTokens: 1,
            reply: '「…정말이지? 약속 어기면 반역죄로 평생 내 곁에 가둬둘 테니까 각오해!」'
          }
        ]
      },
      {
        stage: 3,
        title: '황녀의 비밀 일기와 진심',
        expression: 'awakened',
        prose:
          '이졸데가 소중히 품고 있던 황금빛 찻잔을 내려놓고 두 손을 모은 채 당신을 똑바로 바라봅니다.',
        quote: '「짐은 황제이기 이전에… 네 앞에서만 약해지는 한 명의 소녀란다. 그러니 절대 떠나지 마.」',
        choices: [
          {
            label: '이졸데의 손을 잡고 영원히 함께하겠다고 무릎 꿇는다 (호감도 +2 · 최대 체력 +8 · 심연 +1)',
            affection: 2,
            maxHp: 8,
            covenant: { abyss: 1 },
            reply: '「…바보. 그런 식으로 눈을 맞추면… 짐이 먼저 무너져버리잖아… 사랑해.」'
          }
        ]
      }
    ]
  }
};

export function getHeroine(id) {
  return HEROINES[id] || HEROINES.seraphina;
}

export function getAllHeroines() {
  return Object.values(HEROINES);
}

export function getHeroineAffectionReaction(heroineId, level = 1) {
  const h = getHeroine(heroineId);
  const clamped = Math.max(1, Math.min(5, Number(level) || 1));
  const lines = h.affectionLines || {};
  return (
    lines[clamped] ||
    lines[1] || {
      expression: 'smile',
      greeting: `「${h.name}이(가) 당신 곁에서 미소 짓습니다.」`,
      monologue: `${h.name}의 다정한 기척이 느껴진다.`
    }
  );
}
