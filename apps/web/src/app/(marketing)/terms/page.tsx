import type { Metadata } from "next";

export const metadata: Metadata = { title: "이용약관" };

export default function TermsPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">이용약관</h1>
      <p className="mt-4 text-foreground/60">
        TODO: 약관 본문 (법률 검토 필요)
      </p>
    </section>
  );
}
