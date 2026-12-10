import type { Metadata } from "next";

export const metadata: Metadata = { title: "결제 완료" };

export default function CheckoutSuccessPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">결제 완료</h1>
      <p className="mt-4 text-foreground/60">
        TODO: 서버에서 결제 승인 후 구매 완료 안내
      </p>
    </section>
  );
}
