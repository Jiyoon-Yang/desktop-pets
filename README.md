# desktop-pets

데스크탑 펫 판매 사이트 + 앱 모노레포.

| 경로 | 내용 |
|---|---|
| `apps/web` | 판매 웹사이트 (Next.js 16, TypeScript, Tailwind) |

## 웹 실행

```bash
cd apps/web
pnpm install
cp .env.example .env.local
pnpm dev        # http://localhost:3000
```

- `pnpm lint` / `pnpm format`: 린트, 포맷 (커밋 전 실행)
- 사이트 공통 값(서비스명, 가격, 사업자 정보, 다운로드 링크)은 `apps/web/src/lib/site.ts`에서만 수정

## 웹 폴더 구조

```
src/app/(marketing)  헤더+푸터 공개 페이지: / about shop terms refund privacy
src/app/(auth)       login join
src/app/(account)    로그인 필요: mypage checkout (접근 제어는 src/proxy.ts)
src/components       여러 페이지에서 쓰는 컴포넌트
src/lib              설정, 유틸
```

괄호 `(그룹)` 폴더는 URL에 안 나타나고, `_폴더`는 라우트가 아닌 페이지 전용 파일을 둡니다.
