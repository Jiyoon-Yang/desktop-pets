import { NextResponse, type NextRequest } from "next/server";

// shortcut: 쿠키 존재만 확인함. 백엔드 인증 방식(쿠키 이름, 토큰 검증)이 정해지면 교체.
const SESSION_COOKIE = "session";

export function proxy(request: NextRequest) {
  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next();

  const login = new URL("/login", request.url);
  login.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/mypage/:path*", "/checkout/:path*"],
};
