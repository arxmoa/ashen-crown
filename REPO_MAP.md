# REPO_MAP.md — ASHEN CROWN v2.0

```text
ashen-crown/
├── .nojekyll                 # GitHub Pages 정적 ESM 서빙 보장
├── index.html                # 메인 엔트리 HTML (#ambient-canvas + #app)
├── manifest.webmanifest      # PWA 매니페스트
├── sw.js                     # 오프라인 캐시 Service Worker (v2.0.0)
├── assets/
│   └── icon.svg              # 왕관 × 차원 균열 벡터 아이콘
├── styles/
│   ├── tokens.css            # 다크 판타지 컬러·타이포그래피 토큰
│   ├── layout.css            # HUD, 출신/직업 선택, SVG 그래프 맵 레이아웃
│   ├── artwork.css           # SVG 초상화, 보스 무대, 룬 주사위, 피격 애니메이션
│   ├── battle.css            # 전술 전투, 주사위 트레이, 카드 UI
│   └── story.css             # 연대기 이벤트 및 멀티 엔딩 레이아웃
├── src/
│   ├── main.js               # 앱 마운트, 캔버스 배경 초기화, SW 등록
│   ├── core/
│   │   ├── rng.js            # 시드 기반 PRNG 및 운명 주사위 확률/EV 계산기
│   │   ├── map-gen.js        # 3막 6층 분기형 DAG 탐험 맵 생성기 + 경로 정찰
│   │   ├── run-state.js      # 런 상태, 출신/승천/규칙 모드, 덱 편집, 3축 성약
│   │   └── narrative.js      # 연쇄 서사 매칭, 주사위 스킬 체크, 4종 멀티 엔딩
│   ├── battle/
│   │   └── engine.js         # 턴제 카드 전술 × 운명 갬빗 × 성약 권능 해방 엔진
│   ├── data/
│   │   ├── origins.js        # 4대 출신 배경 (고유 서사 플래그 및 보너스)
│   │   ├── classes.js        # 3대 직업군 (성전 기사·비전 유랑자·그림자 칼날)
│   │   ├── cards.js          # 전술/확률/성약 카드 24종 + 저주 카드
│   │   ├── relics.js         # 고대 성물(유물) 10종
│   │   ├── enemies.js        # 1~3막 일반/정예/군주 보스 및 의도 패턴
│   │   └── events.js         # 3막 배경 설정, 다막 연쇄 이벤트, 4종 엔딩
│   ├── platform/
│   │   ├── storage.js        # LocalStorage 런 세이브 & 엔딩 도감 영속화
│   │   └── audio.js          # Web Audio API 제너레이티브 다크 판타지 BGM/SFX
│   └── ui/
│       ├── ambient-canvas.js # 실시간 잿빛 불씨 & 성약 오라 파티클 캔버스
│       ├── artwork.js        # 직업/보스/사건/주사위 인라인 SVG 일러스트 모듈
│       └── app-view.js       # 상태 기반 SPA 뷰 렌더러 및 인터랙션 바인딩
├── scripts/
│   └── verify.mjs            # 무의존성 ESM 임포트 & 파일 무결성 검증 스크립트
└── tests/
    └── core.test.mjs         # Node 내장 테스트 러너 기반 핵심 로직 검증
```
