---
name: 데스크탑 펫
description: 펫이 실제로 살게 될 바탕화면 위에 열린 창 하나가 곧 상점이다.
colors:
  desk: "#1f6e68"
  window: "#f4f4f2"
  titlebar: "#e6e6e2"
  accent: "#ff8a3d"
  accent-ink: "#a8470a"
  ink: "#171717"
typography:
  display:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "3.375rem"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.4
  lead:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.43
rounded:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  full: "9999px"
spacing:
  tile-x: "12px"
  tile-y: "20px"
  window-pad-sm: "20px"
  window-pad: "40px"
  titlebar: "44px"
  menubar: "44px"
  statusbar: "64px"
components:
  menubar:
    backgroundColor: "{colors.window}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "{spacing.menubar}"
    padding: "0 24px"
  menubar-download:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "6px 12px"
  window:
    backgroundColor: "{colors.window}"
    rounded: "{rounded.md}"
    width: "65rem"
  window-titlebar:
    backgroundColor: "{colors.titlebar}"
    typography: "{typography.label}"
    height: "{spacing.titlebar}"
    padding: "0 16px"
  window-statusbar:
    backgroundColor: "{colors.titlebar}"
    height: "{spacing.statusbar}"
    padding: "0 24px"
  pet-tile:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 8px 8px"
  pet-tile-selected:
    backgroundColor: "#ff8a3d26"
    rounded: "{rounded.md}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
  button-primary-disabled:
    backgroundColor: "#0000001a"
    textColor: "#17171773"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
  desk-icon:
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px"
  dock:
    backgroundColor: "#ffffff33"
    rounded: "{rounded.lg}"
    padding: "8px 16px 12px"
---

# Design System: 데스크탑 펫

## Overview

**Creative North Star: "내 바탕화면"**

이 사이트는 쇼핑몰이 아니라 펫이 실제로 살게 될 바탕화면이다. 진한 틸 바탕화면이 페이지 전체를 덮고, 그 위에 열린 밝은 회백색 창 하나가 상점이다. 방문자가 펫을 고르면 그 펫이 곧바로 창 제목줄 위로 폴짝 올라앉아, "이 애가 내 화면에 산다"를 구매 전에 먼저 보여 준다.

데스크톱 운영체제의 익숙한 재료(메뉴 막대, 제목줄, 신호등 점 세 개, 상태줄, 바탕화면 아이콘, 독)를 그대로 빌려 오되, 화면은 캐릭터가 돋보이도록 물러선다. 색은 틸·회백·주황 셋뿐이고, 주황 하나가 가격, 선택, 주 행동을 모두 맡는다. 하얀 카드 격자 쇼핑몰과 흔한 커머스 장식(배지, 별점, 할인 띠)은 거부한다.

**Key Characteristics:**
- 바탕화면(틸) 위 창(회백) 한 장이 한 화면의 주 무대다.
- 상품은 아이콘처럼 둥근 타일로 놓이고, 카드 테두리나 그림자가 없다.
- 주황은 하나의 역할 묶음(가격·선택·주 행동)에만 쓴다.
- 고른 펫이 창 위로 올라앉는 것이 이 세계의 대표 동작이다.
- Pretendard 하나로 900부터 400까지 무게로만 위계를 만든다.

## Colors

틸 바탕화면, 회백 창, 주황 한 점으로 이뤄진 세 색 팔레트다.

### Primary
- **바탕화면 틸** (#1f6e68): 페이지 전체 바탕. 창, 아이콘, 독이 모두 이 위에 놓인다. 바탕화면 위 글자와 아이콘 선은 흰색이다.
- **신호 주황** (#ff8a3d): 주 행동 버튼 배경, 선택 타일의 외곽선(3px)과 옅은 채움(15%), 키보드 포커스 외곽선, 텍스트 선택 배경.
- **가격 주황 잉크** (#a8470a): 밝은 바탕(창) 위의 가격·종 수 글자 전용. 신호 주황은 회백 위 글자 대비가 모자라 글자에는 쓰지 않는다.

### Neutral
- **창 회백** (#f4f4f2): 창 본문과 메뉴 막대 바탕.
- **제목줄 회색** (#e6e6e2): 창 제목줄과 상태줄. 창 본문과 10% 검정 선(border-black/10)으로 나뉜다.
- **먹색** (#171717): 본문 글자. 보조 글은 70%, 설명 글은 60% 불투명도로 낮춘다.

### Named Rules
**The One Orange Rule.** 주황은 가격, 선택, 주 행동, 포커스 네 곳에만 쓴다. 장식이나 강조 제목에 주황을 쓰면 "누를 수 있다/고른 것이다"라는 신호가 흐려진다.

**The Ink Price Rule.** 밝은 바탕 위 가격 글자는 언제나 가격 주황 잉크(#a8470a)다. 신호 주황(#ff8a3d)은 면과 선에만 쓴다.

## Typography

**Font:** Pretendard Variable (Pretendard, system-ui 대체). 한 가족을 900~400 무게로만 나눠 쓰며, 큰 제목은 촘촘한 자간으로 단단하게 조인다.

### Hierarchy
- **Display** (900, 2.25rem 모바일 → 3.375rem sm 이상, 자간 -0.03em): 창 안 페이지 제목("상점") 하나에만.
- **Headline** (800, 1.25rem): 컬렉션 이름("말랑 친구들"). 같은 줄에 종 수(700, 가격 주황 잉크)와 설명(400, 먹색 60%)이 기준선을 맞춰 이어진다.
- **Lead** (400, 1.125rem, 먹색 70%): 제목 아래 한 줄 소개.
- **Body** (400~700, 1rem): 타일 이름(700), 상태줄 안내.
- **Label** (600~900, 0.875rem): 메뉴 막대(600, 로고 900, 다운로드 700), 창 제목줄 이름(700), 타일 가격(600, tabular-nums), 바탕화면 아이콘 이름(600, 흰색).

## Layout

- 페이지 맨 위는 44px 메뉴 막대이고, 바탕화면은 그 아래 남은 높이를 모두 채운다(flex-1). 여백은 모바일 16px, sm 32px, lg에서는 왼쪽 8vw·오른쪽 160px(아이콘 자리)·아래 128px(독 자리).
- 창은 위에서 128px 내려와 시작하고(올라앉을 펫 자리), 최대 너비 65rem이다. lg 이상에서는 화면 높이에 맞춰 min(43rem, 100svh − 13rem), 최소 30rem로 고정되고 본문만 안에서 얇은 스크롤바로 스크롤된다. lg 미만에서는 창이 늘어나고 상태줄이 화면 아래에 붙는다(sticky).
- 창 본문 여백은 20px(모바일) → 40px(sm). 제목줄 44px, 상태줄 64px 고정 높이.
- 상품 타일 격자: 3열 → 4열(sm) → 6열(lg), 가로 간격 12px, 세로 간격 20px.
- 바탕화면 아이콘과 독은 lg 이상에서만 보인다. 좁은 화면에서는 창 하나만 남긴다.
- 중단점: sm 640px, lg 1024px (Tailwind 기본).

## Elevation & Depth

창만 바탕화면 위로 떠 있다. 창 안은 그림자 없이 색면(회백/제목줄 회색)과 얇은 선으로만 층을 나눈다.

**Shadow Vocabulary**
- **창 그림자** (`0 30px 60px -12px rgba(0,0,0,0.45)`): 바탕화면 위 창 한 장에만.
- **펫 그림자** (`drop-shadow(0 6px 6px rgba(0,0,0,0.25))`): 창 위에 올라앉은 펫 그림에만. 그림 윤곽을 따라 떨어진다.

**The One Floating Window Rule.** 떠 있는 것은 창 하나다. 타일, 버튼, 독에는 그림자를 주지 않는다.

## Shapes

- 창과 상품 타일은 16px 둥근 모서리, 메뉴 막대 다운로드 버튼은 6px, 주 행동 버튼과 바탕화면 아이콘 눌림 영역은 8px, 독은 24px.
- 신호등 점은 12px 원.
- 바탕화면 아이콘은 48px 격자 안의 2.5px 흰 선 SVG(둥근 끝, 15% 흰 채움)다. 글리프 문자나 이모지를 아이콘으로 쓰지 않는다.
- 펫 그림은 상자에 담지 않고 투명 배경 그대로 아래쪽 기준(object-bottom)으로 놓는다.

## Components

### 메뉴 막대
운영체제 메뉴 막대처럼 화면 맨 위에 붙은 44px 띠. 마케팅과 계정 페이지가 함께 쓰는 공용 헤더다. 창 회백 바탕, 아래 10% 검정 선, 0.875rem 600 먹색 글자, 줄바꿈 없음. 왼쪽부터 LOGO(900), 메뉴(상점, 더 알아보기)가 간격 16px → 28px(sm)로 이어지고, 오른쪽 끝에 로그인과 다운로드가 놓인다. 메뉴와 로그인은 호버 시 밑줄(4px 띄움). 다운로드는 신호 주황 바탕, 먹색 700 글자, 6px 모서리, 6px×12px 여백이며 포커스는 2px 먹색 외곽선이다. 그림자는 없다.

### 창 (Signature)
운영체제의 창 그대로. 회백 본문, 위로 44px 제목줄(신호등 점 세 개 #ff5f57·#febc2e·#28c840 + 굵은 창 이름, 선택 시 "펫 상점 — 고양이"), 아래로 64px 상태줄. 제목줄과 상태줄은 제목줄 회색이며 10% 검정 선으로 본문과 나뉜다. 신호등 점은 장식(aria-hidden)이고 운영체제 재료로서만 쓴다.

### 올라앉은 펫 (Signature)
고른 펫(없으면 첫 펫)이 창 제목줄 오른쪽 위에 96px(모바일) → 120px(sm) 크기로 앉는다. 펫이 바뀔 때마다 hop 동작(520ms, cubic-bezier(0.16,1,0.3,1), 아래에서 눌렸다 튀어 오르며 나타남)이 한 번 재생되고, 움직임 줄이기 설정에서는 재생하지 않는다(motion-safe).

### 펫 타일
아이콘 같은 타일: 정사각 그림, 이름(700), 가격(600, 가격 주황 잉크). 테두리 없음.
- 기본: 배경 없음. 호버: 5% 검정 채움 + 그림이 4px 떠오름(300ms ease-out).
- 선택: 신호 주황 15% 채움 + 3px 신호 주황 링, aria-pressed. 다시 누르면 선택 해제.
- 포커스: 3px 신호 주황 외곽선, 2px 띄움.

### 주 행동 버튼 ("데려오기")
상태줄 오른쪽에만 놓인다. 신호 주황 바탕, 먹색 굵은 글자, 8px 모서리, 10px×20px 여백. 호버 시 2px 떠오름, 포커스는 3px 먹색 외곽선. 선택 전에는 비활성(10% 검정 바탕, 먹색 45% 글자)으로 자리를 지킨다. 선택되면 "{이름} 데려오기"가 되어 `/checkout?product={id}`로 이어진다.

### 상태줄 안내
aria-live로 선택 상태를 읽어 준다. 선택 전 "마음에 드는 아이를 눌러 보세요", 선택 후 "**고양이** · 3,000원".

### 바탕화면 아이콘
바탕화면 오른쪽 위 세로 줄. 48px 흰 선 SVG 아이콘 + 흰 레이블. 호버 시 15% 흰 채움, 포커스는 흰 외곽선. 실제 링크(앱 받기, 더 알아보기)다.

### 독
바탕화면 아래 가운데, 20% 흰 반투명 판(24px 모서리) 위에 56px 펫 그림 몇 마리. 순수 장식(aria-hidden)이다.

## Do's and Don'ts

### Do:
- **Do** 새 화면도 바탕화면 틸(#1f6e68) 위에 창(#f4f4f2, 16px 모서리, 창 그림자) 한 장을 주 무대로 놓는다.
- **Do** 상품은 테두리 없는 16px 둥근 타일로 놓고, 선택은 3px 신호 주황 링 + 15% 채움으로 표시한다.
- **Do** 밝은 바탕 위 가격 글자는 가격 주황 잉크(#a8470a)로 쓴다.
- **Do** 펫 그림은 투명 PNG, 가로 280px 이상으로 받는다. 지금 그림은 임시(검정 배경을 로컬에서 지운 것)이며 같은 파일명(`public/pets/{id}.png`)으로 교체한다.
- **Do** 움직임은 motion-safe 안에서만 재생한다.

### Don't:
- **Don't** 하얀 카드 격자 쇼핑몰, 카드 그림자, 배지·별점·할인 띠를 쓰지 않는다.
- **Don't** 신호 주황(#ff8a3d)을 밝은 바탕 위 글자색으로 쓰지 않는다.
- **Don't** 가격·선택·주 행동·포커스 밖에서 주황을 쓰지 않는다.
- **Don't** 창 말고 다른 요소(타일, 버튼, 독)에 그림자를 주지 않는다.
- **Don't** 후기, 판매량 같은 없는 실적을 꾸며 넣지 않는다.

<!-- 열린 항목 (토큰 아님):
- 공용 Footer는 바탕화면 아래 짙은 틸 띠(desk-deep #185752, 흰 글자 80%)다. 사업자 정보는 PG 심사용이라 줄이거나 숨기지 않는다.
- 상점 밖 페이지도 같은 세계를 쓴다: components/Desk.tsx의 Desk(바탕화면), DeskWindow(창 틀, 제목줄 위 펫, 상태줄), DeskPage(창 하나+제목 페이지), Dock. 새 페이지는 이 조각을 조합하고 창 틀을 다시 그리지 않는다.
- 펫 그림은 임시 아트다. 교체 조건: 투명 PNG, 가로 280px 이상, 아래쪽 기준으로 앉는 구도.
- 가격(3,000원)과 서비스명(LOGO)은 미정이다. -->
