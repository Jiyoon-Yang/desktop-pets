import type { Metadata } from "next";

export const metadata: Metadata = { title: "환불정책" };

export default function RefundPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">환불정책</h1>
      <p className="mt-4 text-foreground/60">
        TODO: 환불 기준과 디지털 콘텐츠 청약철회 제한 사항 (법률 검토 필요)
      </p>
    </section>
  );
}
