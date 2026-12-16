import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { DeskPage, textLink } from "@/components/Desk";
import { PET_PRICE, findPet, won, type Pet } from "@/lib/pets";

export const metadata: Metadata = { title: "결제" };

export default function CheckoutPage({ searchParams }: PageProps<"/checkout">) {
  return (
    <Suspense fallback={<Checkout />}>
      <CheckoutFor searchParams={searchParams} />
    </Suspense>
  );
}

async function CheckoutFor({
  searchParams,
}: Pick<PageProps<"/checkout">, "searchParams">) {
  return <Checkout pet={findPet((await searchParams).product)} />;
}

function Checkout({ pet }: { pet?: Pet }) {
  return (
    <DeskPage
      title="결제"
      sitter={pet?.id}
      width="max-w-xl"
      status={
        <>
          <Link href="/shop" className={textLink}>
            {pet ? "다른 아이 고르기" : "상점으로 가기"}
          </Link>
          <button
            type="button"
            disabled
            className="rounded-lg bg-black/10 px-5 py-2.5 font-bold text-foreground/45"
          >
            결제하기
          </button>
        </>
      }
    >
      {pet ? (
        <div className="mt-6 flex items-center gap-4 rounded-2xl bg-black/5 p-4">
          <span className="relative size-16 shrink-0">
            <Image
              src={`/pets/${pet.id}.png`}
              alt=""
              fill
              sizes="64px"
              loading="eager"
              className="object-contain object-bottom"
            />
          </span>
          <p className="font-bold">{pet.name}</p>
          <p className="ml-auto text-lg font-extrabold text-accent-ink tabular-nums">
            {won(PET_PRICE)}
          </p>
        </div>
      ) : (
        <p className="mt-4">고른 아이가 없어요. 상점에서 먼저 골라 주세요.</p>
      )}
      <p className="mt-4 text-foreground/60">
        TODO: PG 결제창 연동 (결제사 미정)
      </p>
    </DeskPage>
  );
}
