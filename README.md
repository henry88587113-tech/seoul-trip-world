# 🗺️ 서울 하루 여행 · How Much Korea?

랜덤 여행 경비를 **0원에 맞추고** 미션을 채우는 1~2분 서울 여행 게임입니다.
경복궁 · 광장시장 · 홍대·연남 · 명동 · 남산 · 한강, 6개 핫플에서 먹고 사고 타며
영수증과 칭호를 받아 보세요.

**Live:** https://henry88587113-tech.github.io/seoul-trip-world/

| 홈 | 돌발 이벤트 | 영수증 결과 |
|---|---|---|
| ![home](screenshots/home.png) | ![event](screenshots/event.png) | ![receipt](screenshots/receipt.png) |

## 게임 방법

1. 오늘의 여행 티켓에서 **50,000~130,000원** 사이 랜덤 경비와 미션 3~4개를 받습니다. (500원 단위)
2. 지도에서 장소를 눌러 먹고, 사고, 이동합니다. 상품의 약 40%는 **??? 숨은 가격**이라 사야 알 수 있어요.
3. 물가 힌트는 **한 판에 1번**, 돌발 서울 이벤트는 **1~2번** 터집니다.
4. 미션을 다 채우고 잔액을 **0원**에 가깝게 맞추면 고득점! 영수증과 코믹 칭호가 나옵니다.

### 3가지 모드
- 🎒 **혼자 여행 도전** — 랜덤 경비로 0원 맞추기
- 🦊 **AI 여행자와 1:1** — 서로 다른 경비로 점수 대결
- 📱 **친구와 같은 폰 1:1** — 가림막으로 번갈아 플레이

## 특징

- **4개 국어** 한국어 / English / 日本語 / Español
- 🗣️ 말소리(TTS) 단독 ON/OFF, 🔊 효과음(Web Audio) 분리
- 📲 PWA 설치 (`beforeinstallprompt` + iOS 홈 화면 추가 안내 3단계, standalone이면 버튼 숨김)
- 오프라인 동작 (서비스 워커 캐시)
- 로컬 최고 기록 · 별점 리뷰 · 오늘의 여행자 랭킹 (서버 없이 기기 저장)
- 자사 배너: KO → 배틀링고 / 영고·플레이온, EN·JA·ES → BattleLingo Korean / MalmunClick
- 모든 단계에 **한 줄 행동 가이드** (4개 국어)
- 서버비 0원: Firebase 등 외부 서비스에 연결하지 않습니다.

## 개발

```bash
cd work/seoul-trip
node build.mjs          # dist/index.html + pwa/ 번들 생성
node test/e2e.mjs       # 390px 모바일 뷰 전체 플로우 검증
node test/capture.mjs   # 대표 캡처 생성
python3 scripts/gen-icons.py  # PWA 아이콘
```

- `src/data.js` — 4개 국어 문자열, 6개 장소·30개 상품, 돌발 이벤트, 미션, 칭호
- `src/core.js` — 저장소·효과음·TTS·게임 엔진·점수·AI
- `src/app.js` — 화면 렌더링과 동작
- `src/styles.css` — 여행 수첩/스탬프 디자인 (라이트·다크)
- `dist/index.html` — 단일 HTML (약 136KB, 외부 요청 0)
- `pwa/` — GitHub Pages 배포 번들 (manifest, sw.js, 아이콘)

## 배포

`pwa/` 내용을 `main`과 `gh-pages` 브랜치에 올리고, GitHub Pages 소스를 `gh-pages` 루트로 설정합니다.
