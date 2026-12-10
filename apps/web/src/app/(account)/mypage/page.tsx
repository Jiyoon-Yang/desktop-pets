import type { Metadata } from "next";

export const metadata: Metadata = { title: "마이페이지" };

export default function MyPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">마이페이지</h1>
      <p className="mt-4 text-foreground/60">
        TODO: 구매 내역, 라이선스 상태, 앱 다운로드
      </p>
    </section>
  );
}
