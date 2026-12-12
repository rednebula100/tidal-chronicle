# 물길의 연대기 · 조사와 브레인스토밍

2026-12-12 · 조사 v0.2 · [마스터 스펙](MASTER-SPEC.md) · [아트 디렉션과 화면 제작서](ART_DIRECTION.md)

## 1. 무엇을 보고 비교했나

문명 시리즈가 만드는 긴 호흡과 도시의 축적에서 출발했다. 이번에는 실제 화면의 **시선 흐름**과 **시간에 따른 상태 변화**를 분리해 조사했다. 게임의 정지 장면에서는 지형·도시·지시·결과가 어떤 크기와 대비로 배치되는지 봤다. 영상에서는 카메라 이동, 머무는 시간, 세계 안의 움직임과 HUD 전환을 확인했다. 편집된 출시 영상, 개발 중 쇼케이스, 출판된 스크린샷과 실제 조작의 시간감은 증거 범위가 다르다. 아래는 열어 본 장면과 그 해석이며, 추가 링크는 설계 의도와 규칙을 대조하는 용도다. 직접 원작을 플레이하거나 성능을 실측한 조사는 아니다.

## 2. 실제 화면 사례

| 작품과 자료 유형 | 관찰 | 왜 게임처럼 느껴지는가 / 우리 게임의 결정 |
|---|---|---|
| **Civilization V** · 후반 Windows 캡처 | Knossos와 Mycenae 주변 지형을 연속적인 전장으로 읽고, 유닛 아이콘과 국경으로 다음 시선을 멈춘다. 좌하단 Frigate는 현재 선택, 우하단은 생산과 미니맵, 위에는 시간과 경제. 서로 다른 시간과 문맥을 코너에 따로 놓았다. [실제 캡처](https://www.mobygames.com/game/49917/sid-meiers-civilization-v/screenshots/windows/496509/) · [설명서 HUD](https://downloads.2kgames.com/civ5/site13/community/feature_manual/Civ_V_Manual_English_v1.0.pdf#page=20) | 지도 가운데가 행동 결과의 무대다. 정찰과 도시의 목록을 모두 중앙에 고정하면 무대가 사라진다. 우리 화면은 다음 턴의 위치는 고정하며 검사창을 선택할 때만 붙인다. |
| **Civilization VI** · 실플레이 캡처와 공식 지구 영상 | HUD 캡처에서 지도 모서리의 조작과 도시별 생산 맥락이 나뉜다. 공식 영상 약 0:37에서는 현대 도시 덩어리, 노란 공업구역, 녹색 농지와 연속 국경선이 문자를 읽기 전 기능 위치를 알려 준다. [실제 화면](https://doope.jp/2017/0161191.html) · [Interface In Game](https://interfaceingame.com/games/sid-meiers-civilization-vi/) · [Unstacking Cities 0:37](https://www.youtube.com/watch?v=x_2CQxw4H20&t=37s) | 건축 형태가 규칙의 변화를 대신 말한다. 우리 게임의 세 헌장은 수평·수직·단차로 구분, 경계 색에 의존하지 않는다. 우리의 밝기 배분과 프레임도 이 실루엣 체계에 맞춰 별도로 설계한다. |
| **Civilization VII** · 개발 쇼케이스와 PC 아카이브 | 공식 쇼케이스 9:38 전후의 개발 중 장면은 연속된 따뜻한 대지와 끊기지 않는 밝은 길, 어두운 작은 물길, 가까운 지붕과 이동 대형을 보여 준다. 이 화면은 거리별 스케일 관찰에 썼다. Game UI Database의 PC 항목과 HUD 분류까지 확인했고 상세 HUD 진입은 보안 확인 화면으로 막혀 출시 UI 판단은 별도 플레이 미리보기를 참고했다. [쇼케이스](https://www.youtube.com/watch?v=Tc3_EO6Bj2M&t=578s) · [Game UI Database PC 항목](https://www.gameuidatabase.com/gameData.php?id=2443) · [Ars 플레이 미리보기](https://arstechnica.com/gaming/2024/08/civilization-vii-preview-a-new-age-dawns-for-this-decades-old-4x-series/) | 길은 타일마다 따로 색칠하는 대신 지역을 잇는다. 우리의 전술 줌에서는 길이 이어지고 교량이 물길을 가리지 않는다. 장 전환은 같은 지형을 남겨 애착을 보존한다. |
| **Old World** · 플레이 캡처와 UI 제작자 포트폴리오 | 캡처에서는 병력·도시의 현 위치 위 임무가 붙고 우측 왕실 인물과 야망이 다른 시간 척도를 이룬다. 제작자 메뉴는 어두운 반투명 메뉴가 인쇄된 지중해 지도보다 작게 배치되어 세계를 먼저 보여 준다. [포위전 캡처](https://www.pcgamer.com/old-world-review/) · [Ryan Wolper 디자인 사례](https://ryanwolper.com/project/old-world) · [PlayCraft HUD](https://playcraft.space/gallery/old-world/map-hud-resource-ledger/) · [Mohawk 규칙 소개](https://mohawkgames.com/oldworld/gameplay/) | 같은 행동 예산을 여러 종류의 행위가 두고 경쟁하면 기회비용이 생긴다. 왕조가 제공하는 애착은 우리 판에서 이름 붙인 도시·영구 헌장·기록으로 대응한다. 왕실 패널 수준의 상시 밀도는 따르지 않는다. |
| **HUMANKIND** · 공식 소개 영상 | 약 1:02, 외교 화면의 좌우에 큰 인물이 서고 가운데 조건을 보인다. 약 1:29, 해안 절벽과 넓은 물 면에서 육지·물·국경의 층이 갈린다. [공식 영상 외교 1:01](https://www.youtube.com/watch?v=Pw-yKOte5eA&t=61s) · [해안 장면 1:29](https://www.youtube.com/watch?v=Pw-yKOte5eA&t=89s) | 상대와 마주 보는 느낌이 나는 대칭은 외교에만 어울린다. 양쪽 문장과 중앙의 실제 접경·교역로를 사용한다. 우리 외교에서 거래 결과는 현 지도와 연결한다. |
| **Endless Legend** · 초기 플레이 캡처와 UI 제작기 | Terreth 장면의 나선형 녹색 도시와 평평한 붉은 땅 사이로 얇은 강이 이어진다. 절벽의 단차가 화면에서 이동 경로를 추측하게 한다. 왼쪽 아래는 현재 타일의 수치만, 우하단은 턴. 개발자 제작기에서는 3D 지형과 겹치는 정보, 여러 화면 상태를 별도로 다룬다. [플레이 캡처](https://www.pcgamer.com/endless-legend-early-access-review/) · [Herbet 제작기, pp. 46–51](https://s3-eu-west-1.amazonaws.com/editor.production.pressmatrix.com/emags/210770/pdfs/original/d87229ab-f70b-4755-80d7-52ffe006423e.pdf#page=46) · [Amplitude 아트 인터뷰](https://www.gamedeveloper.com/design/beyond-strategy-catching-up-with-amplitude-studios-and-i-endless-legend-i-) | 장난감 보드의 단차와 일관된 접지 때문에 인터페이스 조각과 모형 사이에 재질적 연결이 있다. 낮은 시점에서 도시가 길을 덮는 문제는 고정 고도와 라벨 층에서 검사한다. 네온 광석 등 개별 표현 대신 지형과 모형의 크기 관계를 참고. |
| **Age of Wonders 4** · 플레이 캡처와 개발 일지 | Drakspur의 높은 성채가 장소의 표지가 되고, 카메라 오른편 숲에는 낮은 시설과 세로 길 표식이 분리된다. 캡처는 패드 입력 표기가 있는 화면이므로 PC 조작 위치의 근거는 아니다. 개발 일지의 주·도시 확장 그림은 정착지 성장이 지도로 되돌아가는 방식을 보여 준다. [리뷰 캡처](https://www.windowscentral.com/gaming/age-of-wonders-4-review) · [Triumph 도시·확장 일지](https://www.paradoxinteractive.com/games/age-of-wonders-4/news/age-of-wonders-4-dev-diary-8) | 확대 시 수도와 랜드마크가 화면을 잡지만 확대를 빼도 유산 위치가 기억되어야 한다. 광범위한 판타지 특수효과 대신 새 시설의 윤곽과 심도만으로 목표를 구분한다. |
| **Against the Storm** · HUD 캡처와 출시 영상 | HUD의 위쪽 계절 눈금과 자원, 왼쪽 종족, 오른쪽 창고 정보가 각자 배경을 비워 둔다. 빨간 지붕과 청록 화덕, 어두운 숲이 지도에서 시선을 붙든다. 공식 영상 0:36, 비 내리는 개간지에 붉은 잎과 회색 숲이 원을 이루어 중앙에 드러난 장소에 눈이 모인다. 해당 구간은 HUD 측정에 사용하지 않았다. [Interface In Game HUD](https://interfaceingame.com/screenshots/against-the-storm-hud-4/) · [Eremite 출시 영상 0:34](https://www.youtube.com/watch?v=MtA1BAeeOAE&t=34s) | 시간 압력이 화면의 일관된 위치에 있고 세계 날씨가 분위기와 규칙을 함께 만든다. 우리 판의 예보 띠와 한 번의 수위 강조가 같은 사건을 가리켜야 한다. 숲을 드러내는 대비는 탐사 연출에 활용. |
| **Timberborn** · 스팀 트레일러의 gameplay 스틸, 사용자 사례 및 시네마틱 | 식재 프레임에서 건조한 단차와 습한 녹지 경계가 한 컷에 있고 초록 영역이 직접 지정 위치를 보여 준다. 수위 이슈 캡처는 제방·수차·수면 높이를 같이 보여 준다. 시네마틱 1:14 전후의 청색 원경과 따뜻한 생활등은 정서만 참고했다. 별도 수문 설명 영상은 광고가 선행되어 유효한 본편 프레임 확인을 못해 동작 근거에서 제외했다. [PlayCraft 실플레이 프레임](https://playcraft.space/gallery/timberborn/full-hud-oak-planting/) · [수위 사례](https://timberborn.featureupvote.com/suggestions/224410/water-flow-issues) · [Mechanistry 시네마틱 1:14](https://www.youtube.com/watch?v=uGusQjkmlRg&t=74s) · [건기 위키](https://timberborn.wiki.gg/wiki/Drought) | 물의 높이는 건물과 붙일 때 감각이 생긴다. 우리 수위는 젖은 계단 수와 정박한 배로 드러낸다. 연속 물리 장난감은 대조 사례이며, 이 게임은 판독 가능한 정수 인과 모델을 사용한다. |

## 3. 화면 연구에서 새로 생긴 질문

| 연구 질문 | 근거와 추론 | 제작 결정 |
|---|---|---|
| 상태별 구도가 달라져도 같은 세계처럼 읽히나 | Game UI Database의 HUD·지도·툴팁 분류, Interface In Game의 실제 화면, GDC Omer Younas의 UI·아트 디렉션에서 공간과 재질의 참조 방법을 대조했다. 마주보는 외교와 도면을 읽는 기술은 다른 시선 방향을 요구한다. [Game UI Database](https://www.gameuidatabase.com/) · [Interface In Game](https://interfaceingame.com/) · [GDC Art Direction for AAA UI](https://media.gdcvault.com/gdc2018/presentations/Younas_Omer_Art%20Direction%20for.pdf) | 프레임·문장·선 두께·빛만 공유하고 화면을 동일 레이아웃으로 통일하지 않는다. 지도와 외교/기술을 같은 기준 컷에서 승인한다. |
| 작은 지형이 클로즈업에도 같은 방향을 말하는가 | Patterson의 음영 지도에서 작은 능선과 큰 산괴의 표현 강도가 다르다. 대동여지도 목판 자료에서 색이 없어도 기호와 선의 결로 정보를 구별할 수 있다. 동시대 게임 UI에서 아이콘을 여러 크기로 만드는 Vaccaro의 사례도 참고했다. [ETH Relief Shading](https://ikgrelief.ethz.ch/cartographers/patterson/) · [국립중앙박물관 목판 자료](https://www.museum.go.kr/ENG/contents/E0201020000.do?relicId=2577&schM=search) · [Civ V 아이콘 디자인](https://www.foxrocket.com/civ5iconsart.html) | 삼중 줌과 조명 벡터 고정, 지도 기호는 선 성격을 지키고 16px에서는 장식 홈을 하나씩 뺀다. 오버레이를 꺼도 땅과 물의 위치를 읽게 한다. 목판 지도 원본 도안은 쓰지 않는다. |
| 예보가 해법까지 대신 주는가 | Into the Breach 개발 회고의 짧은 반복, 보이는 적 의도와 해법 탐색을 대조했다. 수위가 숨은 입력에서 변하거나 해법이 하나면 계산만 남는다. [GDC Into the Breach 포스트모템](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf) | 확정 날씨·조건부 상대 영향·대안 비용을 분리. 판정은 정산 대기 없이 예보에서 설명하고, 장면은 원인→장소→결과 순서를 사용한다. |
| 적은 콘텐츠가 반복되어도 피곤하지 않은가 | Eremite의 범위 관리 인터뷰와 Civ V의 UI 제작자 설명에서 콘텐츠와 상시 읽기 비용을 분리해 봤다. 소리 연구는 Wwise 전환 문서, 턴제 적응 음악 사례와 SEASON 현장 채집을 참고했다. [Eremite 개발자 인터뷰](https://www.gamedeveloper.com/production/here-s-how-the-small-team-behind-against-the-storm-kept-project-scope-in-check) · [Vaccaro Civ V](https://foxrocket.com/civ5.html) · [Wwise 전환 설계](https://www.audiokinetic.com/download/documents/WwiseProjectAdventure_en.pdf#page=168) · [Dara Crawford의 전략 게임 음악](https://daracrawford.com/audio-blog/applying-adaptive-music-to-turn-based-strategy-games) · [SEASON 음향 사례](https://www.audiokinetic.com/en/blog/season-a-letter-to-the-future/) | 대부분의 턴에는 강·마을의 소리층만 유지, 명령과 결산이 특수 음색을 가짐. 같은 음악 동기를 이어 장 전환의 시간을 압축. 스톱워치로 반복 강도를 검수한다. |
| 창 조정은 작아진 PC 화면에서도 조작을 보존하는가 | MDN 전체화면·ResizeObserver·visualViewport 및 W3C 리플로와 가시 포커스를 조사했다. 지도의 차원과 문장의 줄바꿈은 다르고, 축소판에서 도구를 지우면 사용성 경로가 사라진다. [Fullscreen](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API/Guide) · [ResizeObserver](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver) · [VisualViewport](https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport) · [리플로](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | 지도와 책의 화면 교대, 고정된 하단 조작, 패널에만 스크롤, 창 크기와 실제 125%·200% 등 브라우저 확대 검수. 글자 크기와 카메라 배율 분리. |

### 매체 비교

- **실시간 전경 3D.** 환경의 깊이는 쉽게 만들 수 있지만 주연이 자주 바뀌고, 콘텐츠·재질·채광·맵 레벨 전부를 같은 품질로 맞춰야 한다. 회전 자유도는 첫 판의 전략 가치를 검증하기 전에 가림과 UI 앵커 경우의 수를 늘린다.
- **인쇄 평면.** 국경·경로 판독은 빠르다. 면과 꼴 자체만으로 도시의 생애·마을을 통한 애착·높아지는 물의 체적을 보여 주는 비용이 오히려 커진다. 원거리 줌과 엔딩 장의 조형에 도입한다.
- **선택한 부조 지도.** 월드가 비탈, 석축, 젖음, 나룻배로 판정을 뜻하게 한다. 한 시점·굽기 예산으로 에셋 품질을 통제하고, 게임 중 변하는 수위와 경로만 동적으로 합성한다. 원거리 인쇄면과 근거리 도시 모두 같은 색·빛을 쓴다. 비교 컷에서 평면형이 더 빨리 읽히면 저배율에 부조 정보를 줄인다.

## 4. 재미를 위한 비판과 브레인스토밍

v0.1의 수문은 +2/-2 상태에 명백한 최적해가 자주 생길 수 있다. 매 턴 지시를 수문과 넘기기에 쓰면 정찰과 정치가 주변 장식이 된다. 공존 점수의 두 번의 조약 이행은 이웃이 협조하지 않으면 경로가 막히고, 고정 25턴 전후까지 8점을 채우기 위한 준비가 수치 일감처럼 느껴질 수 있다. 외교나 보급 없이도 외딴 도시가 끝까지 중요하고, 물과 직접 관계없는 헌장도 재미있어야 한다.

| 안 | 장점 | 예상 실패와 선택 |
|---|---|---|
| A · 수문을 매 턴 직접 운영 | 날씨와 파급을 빠르게 가르친다 | 반복 최적화, 상류 독점. 실험 대조군, 독립 수문 퍼즐 사례로 유용 |
| B · 평상시 정책과 위기 예외 | 지시를 도시·탐사·관계에 돌리면서 한 번의 위기 해결을 기억하게 한다 | 완충이 항상 최선이면 특색이 줄어듦. 현지 최적과 하류 최적을 다르게 두고 주 스펙으로 선택. 자리별 대안 실제 확인 필요 |
| C · 강은 날씨와 교역만 움직임 | 4X의 입지·계약을 가장 짧게 읽는다 | 내가 강을 바꿨다는 힘과 인과 연대기가 약해짐. B가 재미를 추가하지 않으면 채택 가능한 완전 대조군 |
| 하구 사람의 계절 이주 | 지도와 애착, 오래된 도로와 새 도시가 다른 세대에 의미가 생김 | 정착 손실이 누적 애착을 무너뜨릴 수 있고 별도의 이동·소유권 필요. 별도 시나리오 후보 |
| 승리를 아예 없애고 강의 공동 이야기를 보존 | 정착과 구조가 중심이 되며 실패에 대한 강제가 적음 | 후반에 경쟁을 뒤집는 목적이 약함. 엔딩의 장면과 이름, 위험을 공유하는 공존 경로에 흡수 |
| 유산 공개 후 현지에서 세 번 정산 | 전략이 도시에 붙고 상대가 마지막 장에 대응할 기회를 얻음 | 견제 피로와 후발 대기. 3회 중 2회, 마지막 성공과 기한으로 조정. 소생 대체 요건 및 유산별 간섭 수단 확인 |

### 종이 판에서 바로 시험할 세 장면

1. **납작해지는 물 퍼즐.** 고정 입지에서 4턴 상류 폭우, 5턴 건기, 7턴 상류·지류 비. 완충은 4·5턴을 넘기고 7턴의 현지 임계에서 별도 조작이 필요하다. 하류를 구하는 수로와 독립 육로를 함께 둔다. A/B/C에서 대응 선택과 되풀이 지시 비율을 비교한다. 정확한 입력값은 [M0 데이터](MASTER-SPEC.md#111-첫-시험판-m0).
2. **같은 지도에서 다른 문명.** 나루에 항시를 세워 교역을 통해 두 도시에 도달하는 플레이와 고지 학촌이 관측소·연구를 쌓는 플레이를 같은 시드에 그린다. 두 판을 바꾼 전략적인 정착지, 해금, 후반 결정과 스카이라인을 한 장씩 비교한다. 화려한 자산보다 ‘다음에 저 길을 만들겠다’는 답변이 먼저다.
3. **마지막 세 턴.** 예시 로그에서 연결은 정산마다 활성 노선 두 개가 필요. T28 수로·육로 성공, T29 수로 통제 실패. T30에 순찰 또는 새 육로로 통과하면 T28과 T30 성공으로 종료. 다른 지역에서 공존을 선포한 경쟁자도 T30 두 번째 성공이면 동시 완성 규칙 적용. AI가 단순히 같은 행동으로 무한히 막는지, 날씨를 이용한 대안이 나온지 본다.

**판단 경계.** 물 조작이 짐처럼 반복되면 B 정책의 폭을 조정하고 C로 재비교한다. 두 유산 해법이 사실상 같은 곡창 순서로 귀결되면 비용과 입지를 바꾼다. 경쟁 없이도 이길 수 있고 경쟁자가 가장 좋은 길을 막을 수 있어야 한다. 처방과 플레이 기록은 [재미 판정](MASTER-SPEC.md#101-재미-가설과-판정)에 있다.

## 5. 제작 기술 선택

| 후보 | 이 화면에 잘 맞는 점 | 채택 여부와 이유 |
|---|---|---|
| Canvas 2D·SVG·DOM | 고정 전술 도식 및 가벼운 UI, 디버깅 단순 | 예보·DOM은 활용, 지도 주 렌더러는 변경. 수위 마스크, 깊이 개체, 등급별 스프라이트와 합성의 실측을 먼저 한다 |
| PixiJS 8 WebGL2 | 아틀라스 배치, 셰이더·메쉬, 분리된 HUD와 정수 Worker, Pages 정적 로딩 | **채택**. 원화의 선명함과 수위의 동적 표현을 한 카메라로 제어. 사용 범위는 장면그래프와 합성 중심. 필터·고해상도 render target이 비용이 될 수 있어 M0 실측. [Pixi Renderers](https://pixijs.com/8.x/guides/components/renderers) · [성능 지침](https://pixijs.com/8.x/guides/concepts/performance-tips) |
| Phaser | 타일 씬, 입력, WebGL FX, 오디오를 빠르게 시작 | 넓은 기본 시스템은 이 프로젝트의 규칙 Worker와 겹치는 부분이 있어 보류. Phaser는 고정 지도의 빠른 제작에서 다시 비교 가능. [Phaser FX](https://docs.phaser.io/phaser/concepts/fx) |
| Three.js 직교 3D | 빛, 그림자, 카메라와 깊이, 수면 머티리얼 | 실시간 높이와 수위 가림이 아틀라스로 부족한 경우의 다음 선택. 더 큰 원화·애셋·모델·LOD 예산이 필요. [Three OrthographicCamera](https://threejs.org/docs/#api/en/cameras/OrthographicCamera) |
| Godot Web | 통합 에디터, 시각·사운드·게임 상태 도구 | 보류. 정적 호스트에서 단일 스레드 경로 선택 가능, 웹 렌더 경로와 내보내기 제약을 초기 단면에서 검증해야 함. [Godot Web export](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html) |
| Unity Web | 강력한 에셋·셰이더·오디오 에디터와 PC 포팅 후보 | 이번 작은 데모의 전송과 시작 시간을 먼저 맞추기 위해 보류. 웹 압축·캐시·호스트 설정에 따라 로드 품질이 달라진다. [Unity Web deployment](https://docs.unity3d.com/6000.0/Documentation/Manual/webgl-deploying.html) |

Blender 정사영으로 diffuse/AO를 굽고 동일한 원화에서 물 마스크와 깊이 앵커를 정의한다. 셰이더 물은 정수 판정이 내린 넓이·위험·젖음을 전달한다. 페이지의 스크롤과 키보드·접근성은 DOM 기능을 활용하고, 화면 연출은 사건과 중립 시각 타임라인으로 분리한다. 오디오는 로컬 Web Audio 그래프와 상태 전환으로 충분할지 첫 기준 컷에서 검증한다. 소스가 맞아도 브라우저·GPU·세이브는 실제 Pages 경로에서 따로 검증한다. [Blender 직교 카메라](https://docs.blender.org/manual/en/latest/render/cameras.html) · [MDN Web Audio](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) · [Vite Pages](https://vite.dev/guide/static-deploy) · [GitHub Pages 워크플로](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

**가장 큰 미검증점.** 정지 컷에서 도시의 물성을 잘 읽더라도, 완충이 플레이 중 뻔하고 세 유산이 비슷한 속도로 쌓이면 게임은 지루할 수 있다. 먼저 M0의 지시 선택과 인과 이해를 확인하고, 아트는 단면의 물·도시·HUD 품질이 검증된 뒤 수량을 늘린다. 영상은 출시·개발 빌드가 섞여 있으므로 원작 제품 전반의 조작 품질은 이 표에서 판정하지 않았다.

## 부록 · v0.1 원조사와 초기 아이디어

아래는 초기 조건을 정하고 반증 가능성을 남긴 기록이다. 최초 설계안과 수치·기술 선택은 v0.2에서 재검토되었으며 규칙 원본은 현재 마스터 스펙이다.

### 문명은 어떤 게임인가

시드 마이어의 《Civilization》은 1991년 MicroProse에서 시작한 턴제 제국 건설 시리즈다. 초기에는 낯선 땅을 정찰하고 정착지 위치를 정한다. 중반에는 도시 성장과 생산, 기술, 이웃 관계가 엮인다. 후반에는 앞서 키운 체계를 승리 조건으로 연결한다. 4X 관점에서 보면 탐험(Explore), 확장(Expand), 활용(Exploit), 제압(Exterminate)이 서로 비용과 시간을 두고 경쟁한다. 플레이어가 쓴 역사는 이름표보다 지도의 경계, 도시의 분포, 기술의 개방 순서와 상대와의 관계에 남는다. [Game Developer의 개발사 인터뷰](https://www.gamedeveloper.com/design/the-history-of-civilization)

초기의 설계 계보에는 《Risk》의 영토, 《SimCity》의 성장, 《Railroad Tycoon》의 연결이 함께 있다. 동명의 보드게임이 직접 원형이라는 설명에는 개발자 회고가 단서를 단다. 《IV》의 개발자 회고는 빠른 프로토타입 반복과 인터페이스를 일찍 확인하는 가치를 보여준다. 《VI》는 지도 위 지구 배치와 인접 효과로 도시 성장을 공간 선택에 묶었다. 《VII》는 시대로 긴 판을 나눴고, 2026년 5월 Test of Time 업데이트에서 한 문명으로 전 시대를 이어 가는 선택을 열고 기존 Legacy Paths를 Triumphs로 교체했다. 시대제의 시도와 출시 이후의 수정 모두 살폈다. 우리 판에서는 지형·도시·조약을 이어가면서 다음 시기에 새 수단을 연다. [Civilization IV GDC 회고](https://gdcvault.com/play/1013460/Play-Early-Play-Often-Prototyping) · [Civilization VI 공식 매뉴얼](https://steamcdn-a.akamaihd.net/steam/apps/289070/manuals/CIV_VI_25TH_ONLINE_MANUAL_ENG.pdf?t=1590082071#page=98) · [Civilization VII 1.4.0 공식 패치](https://support.civilization.com/hc/en-us/articles/51685242291219-Civilization-VII-Patch-Notes-May-19-2026)

‘한 턴만 더’의 작업 가설은 두 개의 시간축이다. 이번 턴에 낯선 지형이나 수문 반응을 확인하고, 2~3턴 뒤 관측소 완공이나 폭우를 기다린다. 전자는 보상이고 후자는 이유다. 최선의 행동이 매번 같거나, 유일한 의미 있는 행동이 턴 넘기기면 이 가설은 실패한다. 선택은 서로 다른 좋은 결과를 약속해야 하며, 불리한 결과를 이해하고 다음 행동을 바꿀 수 있어야 한다. [Soren Johnson의 Sid Meier 설계 회고](https://www.gamedeveloper.com/game-platforms/analysis-sid-meier-s-key-design-lessons) · [GDC Interesting Decisions 발표](https://www.youtube.com/watch?v=WggIdtrqgKg)

### 비교한 게임과 설계 응용

| 레퍼런스 | 자료에서 관찰한 규칙 또는 표현 | 물길의 연대기에서 시험할 결정 |
|---|---|---|
| Old World | 명령이 이동·전투·건설·외교가 공유하는 희소 자원이다. 사건과 야망이 진행 목표에 연결된다. | 턴당 지시 3으로 여러 도시의 행동을 경쟁시킨다. 판의 사건을 도시와 지형에 귀속한다. [Mohawk Games](https://mohawkgames.com/oldworld/gameplay/) |
| Humankind | 시대를 거치며 문화를 조합하고 명성으로 역사를 평가한다. | 도시 이름과 문명 정체성을 유지하고, 선택한 기술과 도시의 실제 사건을 역사 지도에 남긴다. [Amplitude](https://community.amplitude-studios.com/amplitude-studios/humankind) |
| Endless Legend | 광역 계절 효과가 같은 지도의 효용을 바꾼다. Inferno의 일식은 별도 조건에서 선택 기회를 연다. | 예고한 날씨가 풍요로운 굽이를 침수 위험으로 바꾼다. 판마다 경보 타이밍을 조정하되 읽는 규칙은 고정한다. [Amplitude 개발자 글](https://community.amplitude-studios.com/amplitude-studios/endless-legend/blogs/629-inferno-the-dust-eclipse) |
| The Battle of Polytopia | 개발사 판매 페이지는 탐험·정복·기술을 압축한 턴제 4X로 소개한다. | 한 화면에서 지형을 파악하고 핵심 행동에 바로 접근한다. 완결 시간은 우리 판에서 새로 재기한다. [Midjiwan](https://polytopia.com/) |
| Ozymandias | 청동기 제국 건설을 짧게 즐기는 구조이며 목표와 규칙을 압축한다. | 36턴으로 종료 시점과 추격 가능성을 드러낸다. 상위권이 고착되면 맵 확대보다 중후반 목표 조건을 먼저 조정한다. [개발사 상점 페이지](https://store.steampowered.com/app/1768280/Ozymandias_Bronze_Age_Empire_Sim/) |
| Slipways | 거점을 연결하면 여러 식민지의 가치가 함께 오르고, 주요 기술이 연결을 바꾼다. | 노선 하나로 양쪽의 경제가 개선되며 끊어졌을 때 잃는 것도 양쪽에 보인다. 기술은 행동을 연다. [Beetlewing 상점 페이지](https://store.steampowered.com/app/1264280/Slipways/) |
| Anno 1800 | 교역로가 생산과 수요를 잇고 거래의 조건을 플레이어가 조정한다. | 노선 상태와 수익만 읽는 1단계 연산으로 압축한다. 정산에서 정지 원인을 경로 위에 표시한다. [Ubisoft Anno Union](https://www.anno-union.com/devblog-your-own-trading-empire/) |
| Into the Breach | 적 공격 예고가 대응 퍼즐을 만든다. GDC 회고에서는 잘라낸 설계도 확인할 수 있다. | 물이 실제 어디까지 갈지 지도에 먼저 그린다. 잔여 불확실성은 상대 행동의 가능 범위로 표시한다. [Subset Games](https://subsetgames.com/itb.html) · [GDC 설계 회고](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf) |
| Against the Storm | 적대도가 계절과 결합해 위기의 강도를 바꾼다. | 위기가 부담이면서 복구·새 노선·협상의 기회가 되도록 한다. 도시 상실로 바로 이어지는 벌은 피한다. [Hooded Horse 공식 위키](https://wiki.hoodedhorse.com/Against_the_Storm/Hostility) |
| Pandemic | 버린 감염 카드를 다시 위로 올리는 규칙으로 이미 본 위험지가 다시 등장할 수 있다. | 경보의 위치를 미리 보여주면 위험 지식 자체가 자원이 된다. 물길은 상류에서 하류로 원인을 따라갈 수 있어야 한다. [Z-Man 공식 룰북](https://images-cdn.zmangames.com/us-east-1/filer_public/25/12/251252dd-1338-4f78-b90d-afe073c72363/zm7101_pandemic_rules.pdf#page=6) |
| Carto | 플레이어가 지도를 재배열해 세계를 바꾸며 지도가 조작 수단이 된다. | 수문 조작 전후의 파급을 지도에서 직접 읽게 한다. [Sunhead Games 프레스킷](https://sunheadgames.com/en/press/carto/) |
| Dorfromantik | 육각 타일이 모여 연속된 경관을 만든다. | 격자는 선택 때 부각하고 기본 화면에서는 경관의 연결성을 먼저 읽게 한다. [Toukana 상점 페이지](https://store.steampowered.com/app/1455840/Dorfromantik/) |
| Terra Nil | 환경 복구 결과가 지도 전체의 상태 변화로 나타난다. | 침수 흔적, 복구된 둔치, 열린 수로를 실제 상태로 갱신한다. 후일담 지도에서도 변화가 식별되어야 한다. [Free Lives 상점 페이지](https://store.steampowered.com/app/1593030/Terra_Nil/) |
| Freeciv-web · Unciv | 전자는 HTML5/WebGL 브라우저 전략 사례이자 서버를 포함한 별도 구성이다. 후자는 공개 저장소에서 다루는 별개의 문명형 프로젝트다. | 웹에서 전략판을 제공할 수 있다는 근거로 사용한다. 이 프로젝트의 Pages용 규칙 엔진·자산·UI는 독립 설계한다. [Freeciv-web 저장소](https://github.com/freeciv/freeciv-web) · [Unciv 저장소](https://github.com/yairm210/Unciv) |

### 지도, 연출, 기술 조사

#### 가장 가까운 선행 사례

- 《Civilization V》는 육각 칸을 채택해 이동과 지형 관계를 바꿨다. 《VI: Gathering Storm》에서도 범람원과 댐이 도시 입지의 가치 및 홍수 피해에 관여한다. 따라서 강과 댐의 존재 자체는 차별점으로 삼을 수 없다. 이 기획에서는 상류가 물을 보관했다가 저수기에 내보내는 반복 판단을 항행로와 양방 조약의 핵심으로 둔다. [Civilization V 매뉴얼](https://steamcdn-a.akamaihd.net/steam/apps/8930/manuals/Civ_V_Manual_EN_Combined.pdf#page=33) · [Gathering Storm 공식 매뉴얼](https://cdn.2kgames.com/manuals/civilization-vi/gathering_storm/2KGMKT_CIV6_Gathering_Storm_PC_Online_Manual_V7_US.pdf#page=12)
- 《Timberborn》은 가뭄에 저장수를 사용하고 수문과 밸브로 환경에 대응한다. 여기서는 수치가 작고 턴 단위인 모델을 써서 “누가 어떤 선택으로 이웃 노선을 열었는지”를 설명하는 데 계산과 화면을 쓴다. 플레이테스트에서 수문 운영만 남고 교역·협상이 약해지면 조작 옵션을 늘리기 전에 조약과 개설 유인을 조정한다. [Timberborn 공식 위키](https://timberborn.wiki.gg/wiki/Drought)
- 《From Dust》에서는 지형과 물을 다루는 변화 자체가 시각적 볼거리다. 우리 판에서는 강의 방향과 지형을 읽는 일이 먼저이고, 수문 입력은 하천 폭·도시 문장·경고 패턴을 바꾼다. 지형을 자유롭게 다시 조각하는 옵션은 시드별 입지의 가독성을 유지하기 위해 후속 후보로 두었다. [Ubisoft 작품 소개](https://www.ubisoft.com/en-us/company/about-us/our-brands/from-dust)
- 《dotAGE》는 예언과 사건을 대비의 시간으로 바꾼다. 우리 예보는 가까운 날씨 3턴과 이번 정산의 상세 영향으로 제한하고, 상대 선택을 어디까지 알 수 있는지 UI에 드러낸다. [dotAGE 공식 위키](https://dotage.wiki.gg/wiki/The_Prophecy)

#### 제작과 검증 근거

- 유역은 물이 공통 출구로 모이는 지형의 단위이며 하류 유량은 상류 조건에 영향을 받는다. 이를 게임에서 정수 단위의 흐름과 저장으로 축약한다. 상·하류 관계는 지도에 남기고 지하수와 연속 시간 모델은 범위 밖이다. [USGS 유역 자료](https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins)
- 지도 제작의 음영 기법은 능선과 골짜기의 구조를 읽게 해준다. 낮은 줌에서는 강·도시·국경, 높은 줌에서는 시설과 위험 경계가 먼저 보이게 한다. 지도 전체의 시각적 강조는 선택에 따라 재배치한다. [ETH Zürich Relief Shading의 Tom Patterson 사례](https://ikgrelief.ethz.ch/cartographers/patterson/) · [Mapbox 스타일 가이드](https://docs.mapbox.com/map-styles/)
- 축 좌표계의 이웃 계산, 거리, 픽셀-육각 역변환은 정해진 레퍼런스를 따른다. 강은 육각 위에 그려지지만 수리 연산은 더 작은 하천 노드 그래프를 이용한다. 픽셀 해상도 보정에는 기기 픽셀비를 사용하되 상한을 둔다. [Red Blob Games 육각 격자](https://www.redblobgames.com/grids/hexagons/) · [MDN devicePixelRatio](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio)
- 정적 사이트 빌드와 프로젝트 하위 경로 배포를 기준으로 기술을 고른다. 빌드 산출물은 Pages 아티팩트로 배포하고 정적 호스트에서 게임 규칙을 별도 서버 없이 실행한다. 저장은 IndexedDB, 수동 내보내기를 함께 제공한다. 저장 공간과 브라우저의 제거 정책은 환경에 따라 다르다. [GitHub Pages 워크플로](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Vite 정적 배포](https://vite.dev/guide/static-deploy) · [MDN IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) · [MDN 저장 공간](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
- 시뮬레이션 Worker로 입력 반응과 연산을 분리하고 지도가 전달하는 정보를 HTML 조작과 텍스트로도 제공한다. 대비와 포커스, 터치 크기, 모션 감소를 시각 QA에 넣는다. 사운드는 입력 이후 켜며, 무음 상태에서도 결과를 확인한다. 스크린샷 비교는 환경을 고정하고 실제 기기는 별도로 검증한다. [MDN Worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) · [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [MDN 자동재생](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) · [Playwright 시각 비교](https://playwright.dev/docs/test-snapshots)

### 브레인스토밍과 선택

각 안을 **선택의 파급 / 한눈에 보이는 변화 / 적은 조작으로 판을 마칠 가능성 / 반복 가치**로 검토했다. 점수는 5점 만점의 설계 판단이다.

| 안 | 파급 | 시각 | 압축 | 반복 | 판단 |
|---|---:|---:|---:|---:|---|
| 하나의 강, 세 문명 | 5 | 5 | 4 | 5 | 하나의 그래프에서 도시·경제·조약을 결합한다. 채택. |
| 세대마다 지도자가 다시 쓰는 헌법 | 4 | 2 | 3 | 5 | 장기 정체성을 여는 장점. 첫 데모에는 기술 선택과 연대기만 사용한다. |
| 조류에 따라 이어지는 이동 도시 | 4 | 5 | 2 | 4 | 지도 변화가 강하지만 도시 성장·경로 이해를 동시에 초기화할 수 있다. 독립 후속 시나리오 후보. |
| 3턴 뒤의 미래를 동시에 펼쳐 놓는 지도 | 5 | 4 | 2 | 4 | 파급 예측 UI에 흡수한다. 지도는 한 장을 유지하고 이번 정산과 날씨 띠를 제공한다. |
| 이야기가 도시로 전파되는 구전 제국 | 4 | 3 | 3 | 4 | 관계에 눈에 보이는 흔적을 남긴다. 상태 기반 연대기와 조약 보상으로 흡수한다. |
| 국경보다 선박과 시장만 있는 무역 제국 | 3 | 4 | 5 | 4 | 짧고 읽기 쉽다. 국경과 도시 입지를 유지하되 갈등의 주무대를 항행로로 제한한다. |
| 폐허를 공동으로 복구하며 경쟁하는 문명 | 4 | 5 | 4 | 3 | 물길의 복구와 공존 경로로 채택한다. 모든 목표를 협동으로 고정하면 경쟁이 약해질 수 있다. |
| 모래톱이 해마다 옮겨가는 삼각주 | 4 | 5 | 2 | 4 | 사후 검토. 이동 타일과 도시 소유권의 상호작용 범위가 첫 데모보다 크다. |

**채택한 결합.** 상류의 저류가 하류에 선물인 턴과 피해인 턴이 다르다. 같은 버튼은 기후, 도시 위치, 이동로, 조약에 따라 판단을 바꾼다. 이 설계에서 생길 재미는 수문 자체보다, ‘어제 나에게 길을 빌려줬던 도시’가 다음 턴에 내가 흘려보낸 물의 수혜자나 피해자가 되는 데 있다.

**반증할 질문.** 수문을 한 가지 모드로 고정했을 때의 결과가 거의 같다면 증감량을 먼저 조정한다. 국지 조작을 추가해도 하류의 원인을 설명할 수 없다면 노드와 위험 변수를 줄인다. 동일한 해법이 여러 시드를 지배하면 콘텐츠 수를 늘리기 전에 조약·항행 보상과 도시별 예보를 고친다. 정찰 후에 보이는 선택이 줄어들면 가시성 규칙과 맵의 주목 지점을 고친다.

**다음 조사가 답해야 할 것.** M0에서 같은 시드의 수문형과 자동 통과형을 교차 비교한다. M1에서 사건 연출이 인과 이해를 올리는지 장면 전후 회상으로 확인한다. M2에서는 세 유역에 다른 도시 입지 전략이 생기는지 비교한다. MDA는 우선 보고 싶은 플레이어 경험에서 규칙으로 거슬러 가는 틀로 썼다. GameFlow는 목표·피드백·통제 관찰 항목에 사용한다. 실험의 수치 기준은 우리 팀의 가설이다. [MDA 원문](https://users.cs.northwestern.edu/~hunicke/pubs/MDA.pdf) · [GameFlow 원문](https://www.valuesatplay.org/wp-content/uploads/2007/09/sweetser.pdf) · [Game Design Workshop의 반복 설계 발췌](https://www.gamedeveloper.com/design/book-excerpt-game-design-workshop)

## v0.3 구현에서 확인한 레퍼런스

[비교 검수](PRODUCTION.md#비교-검수와-후속-검증)에 본편 스크린샷을 기준으로 Old World, Endless Legend, Timberborn과 비교한 내용을 덧붙였다. 렌더러는 [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer)의 WebGL2 조건과 [Canvas 최적화](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas)의 레이어 캐싱을 비교해 Canvas 2D로 바꿨다. [Playwright 브라우저](https://playwright.dev/docs/browsers)와 [Vite 정적 배포](https://vite.dev/guide/static-deploy.html)의 경로 기준을 제작 검수에 적용했다.
