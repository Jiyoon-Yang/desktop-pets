import type { Metadata } from "next";

export const metadata: Metadata = { title: "개인정보처리방침" };

export default function PrivacyPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">개인정보처리방침</h1>
      <p className="mt-4 text-foreground/60">
        TODO: 수집 항목, 이용 목적, 보관 기간, 개인정보보호책임자 (법률 검토
        필요)
      </p>
    </section>
  );
}
