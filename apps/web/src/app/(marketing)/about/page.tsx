import type { Metadata } from "next";

export const metadata: Metadata = { title: "더 알아보기" };

export default function AboutPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">더 알아보기</h1>
      <p className="mt-4 text-foreground/60">
        TODO: 기능 소개 (검색 노출용 텍스트 위주)
      </p>
    </section>
  );
}
