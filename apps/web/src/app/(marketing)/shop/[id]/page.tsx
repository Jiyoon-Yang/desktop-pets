import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Desk, DeskWindow, primaryButton, textLink } from "@/components/Desk";
import { PET_PRICE, findPet, pets, won } from "@/lib/pets";

export function generateStaticParams() {
  return pets.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[id]">): Promise<Metadata> {
  const pet = findPet((await params).id);
  return { title: pet ? `${pet.name} · 상점` : "상점" };
}

// 상세 = 그 아이가 창 위에 크게 올라앉은 창 하나
export default function PetPage({ params }: PageProps<"/shop/[id]">) {
  return (
    <Desk className="pt-48 sm:pt-56">
      {/* 링크마다 같은 껍데기를 미리 받아 두도록 params 읽기는 Suspense 안에서 */}
      <Suspense
        fallback={
          <DeskWindow title="펫 상점" className="min-h-[28rem] max-w-[44rem]" />
        }
      >
        <PetDetail params={params} />
      </Suspense>
    </Desk>
  );
}

async function PetDetail({ params }: Pick<PageProps<"/shop/[id]">, "params">) {
  const pet = findPet((await params).id);
  if (!pet) notFound();

  const i = pets.indexOf(pet);
  const others = [...pets.slice(i + 1), ...pets.slice(0, i)].slice(0, 6);

  return (
    <DeskWindow
      aria-labelledby="pet-title"
      title={`${pet.name} — 펫 상점`}
      sitter={pet.id}
      bigSitter
      className="max-w-[44rem]"
      status={
        <>
          <Link href="/shop" className={textLink}>
            상점으로 돌아가기
          </Link>
          <Link href={`/checkout?product=${pet.id}`} className={primaryButton}>
            {pet.name} 데려오기
          </Link>
        </>
      }
    >
      <div className="px-5 pt-7 pb-8 sm:px-10 sm:pt-9">
        <h1
          id="pet-title"
          className="text-4xl font-black tracking-[-0.03em] sm:text-[3.375rem]"
        >
          {pet.name}
        </h1>
        <p className="mt-1 text-2xl font-extrabold text-accent-ink tabular-nums">
          {won(PET_PRICE)}
        </p>
        <p className="mt-4 text-lg text-foreground/70">
          내 바탕화면 창 위에 올라앉아 같이 지내요. 앱은 무료예요.
        </p>

        <h2 className="mt-12 text-xl font-extrabold">다른 친구들</h2>
        <ul className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-6">
          {others.map((o) => (
            <li key={o.id}>
              <Link
                href={`/shop/${o.id}`}
                className="group flex flex-col items-center rounded-2xl px-2 pt-2 pb-1.5 text-sm font-bold hover:bg-black/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="relative block aspect-square w-full">
                  <Image
                    src={`/pets/${o.id}.png`}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 90px, 28vw"
                    loading="eager"
                    className="object-contain object-bottom transition-transform duration-300 ease-out group-hover:-translate-y-1"
                  />
                </span>
                <span className="mt-1">{o.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </DeskWindow>
  );
}
