import type { Metadata } from "next";

export const metadata: Metadata = { title: "결제" };

export default function CheckoutPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">결제</h1>
      <p className="mt-4 text-foreground/60">
        TODO: PG 결제창 연동 (결제사 미정)
      </p>
    </section>
  );
}
