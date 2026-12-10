import type { Metadata } from "next";

export const metadata: Metadata = { title: "로그인" };

export default function LoginPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">로그인</h1>
      <p className="mt-4 text-foreground/60">
        TODO: 로그인 폼 (인증 API는 백엔드)
      </p>
    </section>
  );
}
