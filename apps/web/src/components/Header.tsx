import Link from "next/link";

const navLinks = [
  { href: "/shop", label: "상점" },
  { href: "/about", label: "더 알아보기" },
];

export function Header() {
  return (
    <header className="grid grid-cols-3 items-center px-6 py-4">
      <Link href="/" className="font-bold">
        LOGO
      </Link>
      <nav
        aria-label="주요 메뉴"
        className="flex justify-center gap-8 text-sm font-medium"
      >
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href} className="hover:underline">
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center justify-end gap-4 text-sm">
        <Link href="/login">로그인</Link>
        <Link
          href="/#download"
          className="rounded-full bg-foreground px-4 py-2 font-semibold text-background"
        >
          다운로드
        </Link>
      </div>
    </header>
  );
}
