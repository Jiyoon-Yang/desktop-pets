import type { Metadata } from "next";

export const metadata: Metadata = { title: "회원가입" };

export default function JoinPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">회원가입</h1>
      <p className="mt-4 text-foreground/60">TODO: 회원가입 폼, 약관 동의</p>
    </section>
  );
}
