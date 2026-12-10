import Link from "next/link";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <Link href="/" className="font-bold">
        {site.name}
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link href="/shop">구매</Link>
        <Link href="/login">로그인</Link>
        <Link
          href="/#download"
          className="rounded-full bg-foreground px-4 py-2 font-semibold text-background"
        >
          다운로드
        </Link>
      </nav>
    </header>
  );
}
