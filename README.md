# 물길의 연대기 · Tidal Chronicle

[브라우저에서 플레이](https://rednebula100.github.io/tidal-chronicle/)

강 하나를 세 문명이 공유하는 한국어 싱글플레이 전략 게임이다. 강변을 탐험하고 도시를 키우며, 같은 물길의 이웃과 교역하거나 경쟁한다. 물을 저장해 하류 마을을 지킬 수 있지만 상류가 얕아지면 배는 출발하지 못한다.

- **새 연대기**에서 문명·유역·강우 기록·시작 기슭을 고른다. 한 철에 명령을 세 번 내릴 수 있다. 21철부터 유산을 선포하고, 아무도 완성하지 못하면 36철의 명성으로 결판을 낸다.
- **8철 시험 유역**에서 같은 강의 수문 세 가지를 비교할 수 있다.
- 지도를 끌면 이동하고 휠을 돌리면 커진다. Home은 수도, R은 연구, D는 외교, L은 유산, J는 연대기, Enter는 다음 철, Esc는 메뉴를 연다.
- 자동·수동 기록은 브라우저의 IndexedDB에 남는다. 게임 메뉴에서 JSON으로 백업하거나 가져올 수 있다.

## 로컬 실행

Node.js 22에서 `npm ci`, `npm run dev`. `npm test`는 규칙 검증, `npm run build`는 배포 파일 생성이다. 빌드 후 `npm run preview`를 켜고 `node scripts/browser-qa.js http://localhost:4173/`로 Chrome 통합 검수와 스크린샷 촬영을 재현한다. GitHub Actions가 서버 없이 GitHub Pages에 정적 산출물을 배포한다.

[현행 제작 기록과 검수](PRODUCTION.md) · [마스터 스펙](MASTER-SPEC.md) · [아트 디렉션](ART_DIRECTION.md) · [레퍼런스 연구](RESEARCH.md)
