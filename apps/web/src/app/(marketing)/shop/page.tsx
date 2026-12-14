import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PetWindow } from "./_components/PetWindow";

export const metadata: Metadata = { title: "상점" };

const dockPets = ["bear", "chick", "seal", "frog"];

export default function ShopPage() {
  return (
    <div className="relative flex-1 bg-desk px-4 pb-10 sm:px-8 lg:pr-40 lg:pb-32 lg:pl-[8vw]">
      <PetWindow />

      <nav
        aria-label="바탕화면 바로가기"
        className="absolute top-10 right-8 hidden flex-col gap-7 text-center text-sm font-semibold text-white lg:flex"
      >
        <DeskIcon href="/#download" label="앱 받기">
          <path d="M14 6h14l8 8v28H14z" />
          <path d="M28 6v8h8M25 20v13m-5-5 5 5 5-5" />
        </DeskIcon>
        <DeskIcon href="/about" label="더 알아보기">
          <path d="M6 14h13l4 4h19v22H6z" />
        </DeskIcon>
      </nav>

      <div
        aria-hidden
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-end gap-3 rounded-3xl bg-white/20 px-4 pt-2 pb-3 lg:flex"
      >
        {dockPets.map((id) => (
          <span key={id} className="relative size-14">
            <Image
              src={`/pets/${id}.png`}
              alt=""
              fill
              sizes="56px"
              loading="eager"
              className="object-contain object-bottom"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

function DeskIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center gap-1.5 rounded-lg p-2 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
    >
      <svg
        aria-hidden
        viewBox="0 0 48 48"
        className="size-12 fill-white/15 stroke-white"
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {children}
      </svg>
      {label}
    </Link>
  );
}
