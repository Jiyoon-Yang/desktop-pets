"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { DeskWindow, primaryButton, textLink } from "@/components/Desk";
import { PET_PRICE, pets, won, type Pet } from "@/lib/pets";

// 상점 = 바탕화면 위 창 하나. 고른 펫이 창 제목줄 위로 올라앉는다.
export function PetWindow() {
  const [picked, setPicked] = useState<Pet | null>(null);
  const sitter = picked ?? pets[0];

  return (
    <DeskWindow
      aria-labelledby="shop-title"
      title={`펫 상점${picked ? ` — ${picked.name}` : ""}`}
      sitter={sitter.id}
      className="mx-auto mt-32 max-w-[65rem] lg:mx-0 lg:h-[min(43rem,calc(100svh-13rem))] lg:min-h-[30rem]"
      status={
        <>
          <p
            aria-live="polite"
            className={`text-sm sm:text-base ${picked ? "max-sm:sr-only" : ""}`}
          >
            {picked ? (
              <>
                <b>{picked.name}</b> · {won(PET_PRICE)}
              </>
            ) : (
              "마음에 드는 아이를 눌러 보세요"
            )}
          </p>
          {picked ? (
            <div className="flex items-center gap-4 max-sm:w-full max-sm:justify-between sm:gap-5">
              <Link href={`/shop/${picked.id}`} className={textLink}>
                자세히 보기
              </Link>
              <Link
                href={`/checkout?product=${picked.id}`}
                className={primaryButton}
              >
                {picked.name} 데려오기
              </Link>
            </div>
          ) : (
            <button
              type="button"
              disabled
              className="rounded-lg bg-black/10 px-5 py-2.5 font-bold text-foreground/45"
            >
              데려오기
            </button>
          )}
        </>
      }
    >
      <div className="[scrollbar-width:thin] [scrollbar-color:rgb(0_0_0/0.25)_transparent] px-5 pt-7 pb-8 sm:px-10 sm:pt-9 lg:flex-1 lg:overflow-y-auto">
        <h1
          id="shop-title"
          className="text-4xl font-black tracking-[-0.03em] sm:text-[3.375rem]"
        >
          상점
        </h1>
        <p className="mt-2 text-lg text-foreground/70">
          창 위에 올라앉아 같이 지내요. 마음에 드는 아이를 데려가세요.
        </p>

        <div className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-xl font-extrabold">말랑 친구들</h2>
          <span className="font-bold text-accent-ink">20종</span>
          <p className="text-foreground/60">
            한 마리 {won(PET_PRICE)} · 앱은 무료예요
          </p>
        </div>

        <ul className="mt-5 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-6">
          {pets.map((pet) => {
            const on = picked?.id === pet.id;
            return (
              <li key={pet.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPicked(on ? null : pet)}
                  className={`group flex w-full flex-col items-center rounded-2xl px-2 pt-3 pb-2 transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    on ? "bg-accent/15 ring-3 ring-accent" : "hover:bg-black/5"
                  }`}
                >
                  <span className="relative block aspect-square w-full">
                    <Image
                      src={`/pets/${pet.id}.png`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 140px, 30vw"
                      loading="eager"
                      className="object-contain object-bottom transition-transform duration-300 ease-out group-hover:-translate-y-1"
                    />
                  </span>
                  <span className="mt-2 font-bold">{pet.name}</span>
                  <span className="text-sm font-semibold text-accent-ink tabular-nums">
                    {won(PET_PRICE)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </DeskWindow>
  );
}
