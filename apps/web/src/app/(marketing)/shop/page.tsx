import type { Metadata } from "next";

export const metadata: Metadata = { title: "구매" };

export default function ShopPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">구매</h1>
      <p className="mt-4 text-foreground/60">
        TODO: 가격, 정식판/체험판 비교, 구매 버튼 → /checkout
      </p>
    </section>
  );
}
