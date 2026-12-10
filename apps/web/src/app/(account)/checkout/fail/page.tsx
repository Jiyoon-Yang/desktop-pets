import type { Metadata } from "next";

export const metadata: Metadata = { title: "결제 실패" };

export default function CheckoutFailPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">결제 실패</h1>
      <p className="mt-4 text-foreground/60">TODO: 실패 사유 표시, 다시 시도</p>
    </section>
  );
}
