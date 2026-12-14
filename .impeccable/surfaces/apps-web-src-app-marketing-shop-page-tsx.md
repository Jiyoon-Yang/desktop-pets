---
version: 1
slug: "apps-web-src-app-marketing-shop-page-tsx"
primary_target: "apps/web/src/app/(marketing)/shop/page.tsx"
related_targets: []
---

# 상점 (/shop)

- Scope: `apps/web/src/app/(marketing)/shop/page.tsx` 상점 첫 화면 + 상품 20종 목록, 선택, 구매 진입.
- Mode: Persuade
- Audience/job: 바탕화면 펫을 처음 둘러보는 방문자. 마음에 드는 한 마리를 골라 구매로 넘어간다.
- Proof: 실제 캐릭터 그림 20종(임시 아트). 후기나 판매량은 없으므로 만들지 않는다.
- Constraints: 다정한 해요체. 앱 무료 + 마리당 3,000원(가정)이 한눈에 보여야 한다. 흔한 쇼핑몰 느낌 금지. 사는 법이 헷갈리면 안 된다. 그림은 교체될 예정이다.
- Open decisions: 최종 가격, 서비스명(LOGO 자리), 체크아웃의 `product` 처리.

## Direction contract

**THESIS:** 상점은 펫이 실제로 살게 될 바탕화면 그 자체다. 바탕화면 위에 열린 창 하나가 상점이고, 고른 펫은 곧바로 그 창 위에 올라앉는다. 하얀 카드 격자 쇼핑몰을 거부한다.

**OWN-WORLD:** 진한 틸 바탕화면(#1F6E68)이 페이지 전체 바탕이고, 위에는 반투명 흰 메뉴 막대, 가운데에는 밝은 회백색 창(#F4F4F2)이 놓인다. 창에는 회색 제목줄, 신호등 점 세 개, 아래 상태줄이 있다. 창 안 상품은 아이콘처럼 둥근 타일 격자로 놓이고, 주황(#FF8A3D) 한 가지가 가격, 선택 외곽선, 주 행동을 맡는다. 바탕화면 오른쪽에는 아이콘, 아래에는 독이 있다. 제목은 Pretendard 900이다.

**STORY:** 방문자는 첫눈에 "바탕화면 속 창 = 상점"이라는 것과 창 위에 앉은 펫을 본다. "이 애가 내 화면에 산다"를 느낀다. 20마리를 아이콘처럼 훑고 하나를 누르면 선택되고, 그 펫이 창 제목줄 위로 올라앉는다. 상태줄에는 "고양이 · 3,000원 · 데려오기"가 뜨고, 데려오기를 누르면 /checkout?product={id}로 이동한다. 앱 무료와 한 마리 3,000원은 섹션 머리에서 바로 읽힌다.

**FIRST VIEWPORT:** 1440×900 기준이다. 맨 위는 메뉴 막대(LOGO, 상점, 더 알아보기, 로그인, 주황 다운로드)이고, 그 아래로 틸 바탕화면이 화면 전체를 채운다. 왼쪽 가운데에 약 1040×690 창이 있고, 창 제목줄 오른쪽 위에 펫 한 마리가 앉아 있다. 창 안에는 "상점"(54px/900), 한 줄 소개, "말랑 친구들 20종 · 한 마리 3,000원 · 앱은 무료", 6열 타일 격자가 들어간다. 상태줄 오른쪽 "데려오기"가 주 행동이다. 바탕화면 오른쪽 위에는 아이콘 2개, 아래 가운데에는 독이 있다.

**FORM:** 내 바탕화면 (grounded list 1위, IMPECCABLE’S PICK으로 선택) · seed:5abb7f71b6993133

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
