# 물길의 연대기 v0.3 제작 기록

v0.2의 기획서, 아트 디렉션, 조사 문서를 제작 전에 모두 읽고 8철 시험 유역부터 구현했다. 이 문서는 구동하는 판의 결정과 검증을 기록한다.

## 시험 유역에서 본편으로

- A는 직접 명령, B는 상시 완충과 위기 명령, C는 수문 없이 진행한다. 동일 조건에서 B의 4–6철 상류/하류/저수량은 각각 2/3/2, 3/3/0, 1/1/0이다. 7철의 기본 정책은 3/5/0이며 하류가 넘친다. 저장으로 1/3/2가 되어 하류 마을은 안전하고 상류의 갈수 때문에 교역은 계속 멈춘다. 예보·정착지 안전·끝단 간 항행 상태를 따로 표기했다.
- 본편은 19×15 육각형, 강 유역 셋과 강우 패턴 넷, 시작 기슭 셋, 플레이어 문명 하나와 자동 운영하는 경쟁 문명 둘을 사용한다. 지도는 각 유역의 연결 지점을 고정하고 지형·흔적은 시드로 재현한다. 본편 합류부의 범람 한계는 해당 지점의 기준 유량에서 산출했다. 예보의 다음 철은 이 철 명령으로 달라지는 예상 저수량부터 계산한다.
- 연구 9종, 건물 9종, 헌장 3종, 정찰·유물, 개척과 부속지, 수문·계절, 조약·항행, 시대·유산·명성으로 연결된다. 개별 명령은 즉시 반영하고 AI는 철 정산 시 교대로 최대 3명령을 실행한다. 여유 난이도에서는 최대 2명령이다. 조약은 발견한 경쟁 문명에 비용을 지불하면 즉시 체결한다. 출항 조건은 같은 줄기의 두 나루와 안전 수위, 문명이 다르면 활성 협약이다.
- 연구와 재료가 허용될 때 건물은 같은 철에 완공된다. 유산은 21–34철 중 선포한 철부터 3철 검사한다. 마지막 철을 포함해 두 번 성공하면 결판을 내고 실패하면 선포가 풀린다. 명성 동률은 구조·공동협약 기록, 이어 문명 인덱스 순이다.
- 이동은 개별 토큰 정찰대 하나로 시작하고 군사 전투는 사용하지 않는다. 자원 이름은 타일과 지형의 맥락이며 채취량은 부속지의 지형 분류를 따른다. 의도한 전략은 최초 기슭·작은 명령 예산·계절을 이용하는 세 경로의 경합이다.

## 화면과 제작 방식

- Canvas 2D가 지형·도시·선박·정찰대·수로를 그리고, 키보드 접근 가능한 HTML이 현장 기록·전망·주요 화면을 담당한다. 작게 동작하는 지도의 복잡도와 브라우저 진입 비용을 기준으로 PixiJS/WebGL2를 도입했던 기획을 바꿨다. 고해상도 지형 레이어는 지도별로 캐시하고 물길과 동적 정착지만 별도 합성한다. 런타임 CDN이 없다.
- 물의 굵기·색·여울선은 유량과 범람 및 갈수에 반응한다. 부속지에 경작 흔적, 인구 증가에 건물, 건설에 구조물과 짧은 먼지, 나루에 잔교, 헌장에 계단 제방·높은 학술 지붕·항구 실루엣을 붙인다. 물결, 연기와 선박은 움직임 설정에 따른다. 저수량과 도시 안전은 글자로도 표시한다.
- 첫 검수에서는 강이 분절된 관처럼 보였고 작은 창에서 수도가 가려졌다. 두 번째 패스에서는 합류부 곡선의 접선을 연결하고 여러 번의 패스로 물을 합성했다. 원화 톤에 맞춘 퇴적 무늬를 씌우고 카메라 기본 초점을 창에 따라 조정했다.
- 원화 `public/art/river-estuary.webp`는 어두운 좌측 여백과 우측의 청록 강, 층돌, 흙기와 마을이 있는 박물관 부조 풍경을 지정해 생성한 뒤 WebP로 압축했다. `public/art/floodplain-grain.webp`는 정사영 최상공, 지평선과 큰 사물을 제거한 담황토 범람원, 불균일한 안료 및 퇴적선을 지정해 생성한 뒤 채도와 밝기를 조정했다. 지도에 심은 삼나무·층돌·중심 전각은 원화 스프라이트를 투명 WebP로 제작했다. 추가 건물·선박·정찰대·문장과 상태 표시를 Canvas와 CSS로 작화했다. 선택 테두리는 건물 아래에 합성해 지붕을 자르지 않는다.
- Web Audio에서 물 앰비언스와 명령·성장·범람·시대에 대응하는 음을 합성한다. 시대별 짧은 선율과 음량 조절도 같은 음향 시스템에서 합성한다.
- 자동 저장은 캠페인의 시작과 명령·철 확정 뒤, 수동 저장은 메뉴에서 기록한다. 자동 슬롯은 IndexedDB 쓰기 트랜잭션에서 세대를 비교해 이전 탭의 덮어쓰기를 거부한다. 새 캠페인과 가져오기·수동 슬롯 불러오기는 그 쓰기 결과를 받은 뒤 새 화면을 연다. 브라우저 설정은 실시간이고 가져올 파일은 형식·필드·강 연결 및 범위를 먼저 확인한다.

## 비교 검수와 후속 검증

- [Old World](https://store.steampowered.com/app/597180/Old_World/)의 작은 주문 자원과 지속적으로 남는 지역 지명은 상단의 거시 자원 및 현장 정보와 비교했다. 명령 인장은 우하단의 철 넘기기와 결합했고, 도시 이름표와 소유자 색은 본판에서도 지도에 남겼다. Old World처럼 초반에도 지도에서 읽히는 목표 밀도는 더 평가할 부분이다.
- [Endless Legend 공식 매뉴얼의 Adventure Map](https://cdn.steamstatic.com/steam/apps/289130/manuals/User%27sManual.pdf#page=9)에서 숲과 절벽의 큰 외곽을 확인했다. 작은 창에서도 숲과 산이 다른 형상으로 읽히도록 했으며, 본편의 조감 실루엣과 도시 변천의 세밀함은 해당 작품보다 단순하다.
- [Timberborn 출시판 스크린샷](https://store.steampowered.com/app/1062090/Timberborn/)에서 수로와 제방이 작업 장소에서 보이는 점을 비교했다. 항행선, 물 높이, 배수·건설 실루엣을 지도에 반영했다. 넓은 조감 거리에서 한 철의 변화가 잘 보이는지는 사람 플레이테스트 과제다.
- 기능 자동화는 규칙·데이터·조작·레이아웃을 확인한다. 어느 길이 즐거운지, 플레이어가 물 관리에 피로를 느끼는지, 문명을 다시 선택하고 싶은지는 사람의 관찰과 재플레이로 검증해야 한다. Steam 출시급 합격 판단과 원안의 6명 비교 실험은 보류한다.

## 검수 재현

- 로컬에서 `npm test`, `npm run build`, `npm run preview`. 검수 스크립트는 브라우저에서 시험 유역에 진입해 7철 저장 반응 및 8철 결과, 본편 시작과 연구·건설, 저장/불러오기·재시작과 파일 왕복, 다양한 창 크기와 확대, 본편 종료를 확인한다.
- 스크린샷은 `qa-output/` 아래에 기록된다. 배포 기록에는 공개 URL과 검수 커밋, 실행한 브라우저만 추가한다.


## 2026-12-12 공개 빌드 검수

- 공개 실행 파일은 [36994f8](https://github.com/rednebula100/tidal-chronicle/commit/36994f85e6fe10a11c74be6e1c4c032611c909bd)에서 배포됐다. [GitHub Pages 배포 기록](https://github.com/rednebula100/tidal-chronicle/actions/runs/48935732860) · [공개 게임](https://rednebula100.github.io/tidal-chronicle/)
- 규칙 테스트 4건은 7철 갈수·범람, 명령 예산, 유역 3종×시드 4종의 물 보존 및 판 종료, 유산 3종의 완료 판정을 검증했다. 3개 유역·4개 시드·3개 문명 조합에서 같은 합법 행동 정책으로 36판을 정산했다. 종료 철 중앙값은 27, 범위는 23–32였다. 공존 20, 지식 13, 교역 3으로, 교역이 이 정책에서 상대적으로 드물다. 각 승리 경로의 판정은 확인했고 경로 간 밸런스는 남아 있다.
- Windows의 Chrome 158.0.8127.108, Edge 159.0.4402.55, Firefox 151.0에서 공개 주소로 시작, 상류 저장에 따른 예보 변화, 시험 보고서, 본편 연구·건설, 파일 내보내기·가져오기, 수동·자동 슬롯, 다중 탭 충돌, 전체 화면, 지도 확대 조작과 종료를 검수했다. 패배 화면은 메뉴에서 시작한 판에서, 승리 화면은 정상 규칙으로 25철까지 진행한 저장을 가져와 마지막 철을 UI에서 확정해 확인했다.
- 창 크기는 1440×900과 1920×1080·1280×720·1024×600·800×500·640×400·480×360 CSS 픽셀을 사용했다. 별도 Chromium 컨텍스트에서 실제 페이지 확대 100·125·150·200%를 적용했고, 열린 지도의 html/body에 스크롤이 생기지 않는지와 연구 화면 진입을 검수했다. 200%의 실제 CSS 뷰포트는 720×450이었다.
- Windows Chrome 158의 1920×1080 공개 화면에서 모션을 활성화하고 rAF 120개를 표본으로 기록했다. 프레임 간격 p95 16.8ms, 두 시점 사이 지도 표본에서 바뀐 픽셀 3,089개. 정지 지도에서 측정한 결과로, 저사양 기기와 실제 플레이 중 성능 예산을 대표하지 않는다. 브라우저 설정의 음량과 모션 전환은 검증했다. 오디오 믹스의 청감은 별도 검수 대상이다.
- Firefox에서 수동 슬롯 복원 후 곧바로 새로고침하면 이전 자동 슬롯을 읽는 경쟁 상태가 발견됐다. 새 화면을 열기 전에 IndexedDB 커밋을 기다리도록 수정했다. 수정한 공개 빌드에서 세 브라우저의 같은 검수가 통과했다. Safari와 실사용자 플레이테스트는 진행하지 않았다.

## 원화의 재제작 기준

- `public/art/river-estuary.webp` · 16:9 풍경. Ink-printed hand-painted miniature of a fictional Korean river civilization. Slate-turquoise river, stratified ochre terraces, a cream stone settlement with angular indigo tile roofs, warm late-afternoon light. Keep the left third dark and sparse for live menu text. No text, hexes, borders or UI in the asset.
- `public/art/floodplain-grain.webp` · 담황토 텍스처. Rectangular orthographic top-down aerial texture with mottled dry-brush ink, fine fluvial sand and eroded striations. No horizon, perspective, water, buildings or trees. Convert for low-contrast multiply on the terrain layer.
- `public/art/cedars.webp`, `public/art/shale.webp`, `public/art/hall.webp` · 독립 스프라이트 원화. Three isolated sprites on a transparent sheet. A grove of tapered Korean cedars, layered limestone crags without snow, and an early cream plaster timber hall with black-green glazed tile roofs. Ink-printed relief, orthographic, warm top-left light, readable silhouettes and no ground plane. Crop with transparent edges and export separately.

스크린샷은 로컬의 `qa-output/final-chrome/`, `qa-output/final-edge/`, `qa-output/final-firefox/`와 배율 검수 폴더 `qa-output/browser-zoom/`에 남겼다. `06-campaign.png`는 본편 첫 지도, `03-trial-intervention.png`는 갈수와 항행 정지, `08-campaign-result.png`와 `09-campaign-victory.png`는 양쪽 결과다.
