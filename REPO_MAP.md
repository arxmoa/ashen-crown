# REPO_MAP.md — ASHEN CROWN v3.0

```text
ashen-crown/
├── .nojekyll                 # GitHub Pages 정적 ESM 서빙 보장
├── index.html                # 메인 엔트리 HTML (#ambient-canvas + #app)
├── manifest.webmanifest      # PWA 매니페스트
├── sw.js                     # 오프라인 캐시 Service Worker (v3.0.0)
├── assets/
│   └── icon.svg              # 왕관 × 차원 균열 벡터 아이콘
├── styles/
│   ├── tokens.css            # 로맨틱 다크 판타지 컬러·타이포그래피 토큰
│   ├── layout.css            # HUD, 히로인 선택, 거점 & 유대 UI 레이아웃
│   ├── artwork.css           # 2D 미소녀 SVG 바스트, VN 무대, 룬 주사위, 피격 FX
│   ├── battle.css            # 전술 전투, 주사위 트레이, 카드 UI
│   └── story.css             # 비주얼 노벨 대화창, 선택지, 엔딩 갤러리
├── src/
│   ├── main.js               # 앱 마운트, 캔버스 배경 초기화, SW 등록
│   ├── core/
│   │   ├── rng.js            # 시드 기반 PRNG 및 운명 주사위 확률/EV 계산기
│   │   ├── run-state.js      # 런 상태, 히로인 호감도, 출신/승천/규칙 모드, 덱 관리
│   │   └── narrative.js      # 선택지 사건 판정, 인연 대화 리졸버, 히로인/성약 엔딩
│   ├── battle/
│   │   └── engine.js         # 턴제 카드 전술 × 운명 갬빗 × 히로인 합동 지원 엔진
│   ├── data/
│   │   ├── origins.js        # 4대 출신 배경 (고유 서사 플래그 및 보너스)
│   │   ├── classes.js        # 3대 메인 파트너 히로인 (세라피나·리리스벨·아야메)
│   │   ├── heroines.js       # 6인 동행 히로인 인연 스토리, 전투 지원기, 개별 트루 엔딩
│   │   ├── cards.js          # 전술/확률/성약 카드 24종 + 저주 카드
│   │   ├── relics.js         # 고대 성물(유물) 10종
│   │   ├── enemies.js        # 1~3막 미소녀 라이벌/정예/군주 보스 및 대사/의도 패턴
│   │   └── events.js         # 3막 배경 설정, 다막 연쇄 이벤트, 주사위 판정 선택지
│   ├── platform/
│   │   ├── storage.js        # LocalStorage 런 세이브 & 엔딩 도감 영속화
│   │   └── audio.js          # Web Audio API 제너레이티브 다크 판타지 BGM/SFX
│   └── ui/
│       ├── ambient-canvas.js # 실시간 잿빛 불씨 & 성약 오라 파티클 캔버스
│       ├── artwork.js        # 14종 2D 미소녀 SVG 바스트(표정 변화) & 장면 일러스트
│       └── app-view.js       # 비주얼 노벨 선택지 거점, 인연 대화, 전투 뷰 렌더러
├── scripts/
│   └── verify.mjs            # 무의존성 ESM 임포트 & 파일 무결성 검증 스크립트
└── tests/
    └── core.test.mjs         # Node 내장 테스트 러너 기반 핵심 로직 검증
```
