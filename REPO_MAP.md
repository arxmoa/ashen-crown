# REPO_MAP.md — ASHEN CROWN

```text
ashen-crown/
├── .nojekyll                 # GitHub Pages 정적 ESM 서빙 보장
├── index.html                # 메인 엔트리 HTML
├── manifest.webmanifest      # PWA 매니페스트
├── sw.js                     # 오프라인 캐시 Service Worker
├── assets/
│   └── icon.svg              # 왕관 × 차원 균열 벡터 아이콘
├── styles/
│   ├── tokens.css            # 다크 판타지 컬러·타이포그래피 토큰
│   ├── layout.css            # HUD, 타이틀, 직업 선택, 노드 맵 레이아웃
│   ├── battle.css            # 전술 전투, 운명 주사위 트레이, 카드 UI
│   └── story.css             # 연대기 이벤트 및 멀티 엔딩 레이아웃
├── src/
│   ├── main.js               # 앱 마운트 및 Service Worker 등록
│   ├── core/
│   │   ├── rng.js            # 시드 기반 PRNG 및 운명 주사위 확률/EV 계산기
│   │   ├── map-gen.js        # 3막 6층 분기형 DAG 탐험 맵 생성기
│   │   ├── run-state.js      # 런 상태, 덱 편집, 3축 성약(질서·혼돈·심연) 관리
│   │   └── narrative.js      # 확률 이벤트 판정 및 4종 멀티 엔딩 리졸버
│   ├── battle/
│   │   └── engine.js         # 턴제 카드 전술 × 운명 갬빗 전투 엔진
│   ├── data/
│   │   ├── classes.js        # 3대 직업군 (성전 기사·비전 유랑자·그림자 칼날)
│   │   ├── cards.js          # 전술/확률/성약 카드 24종 + 저주 카드
│   │   ├── relics.js         # 고대 성물(유물) 10종
│   │   ├── enemies.js        # 1~3막 일반/정예/군주 보스 및 의도 패턴
│   │   └── events.js         # 3막 배경 설정, 분기 이벤트, 4종 엔딩 텍스트
│   ├── platform/
│   │   ├── storage.js        # LocalStorage 런 세이브 & 엔딩 도감 영속화
│   │   └── audio.js          # Web Audio API 프로시저럴 판타지 효과음 엔진
│   └── ui/
│       └── app-view.js       # 상태 기반 SPA 뷰 렌더러 및 이벤트 바인딩
├── scripts/
│   └── verify.mjs            # 무의존성 ESM 임포트 & 파일 무결성 검증 스크립트
└── tests/
    └── core.test.mjs         # Node 내장 테스트 러너 기반 핵심 로직 검증
```
