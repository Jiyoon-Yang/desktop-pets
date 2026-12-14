import Link from "next/link";

const navLinks = [
  { href: "/shop", label: "상점" },
  { href: "/about", label: "더 알아보기" },
];

// 바탕화면 메뉴 막대: 왼쪽에 로고와 메뉴, 오른쪽에 로그인과 주황 다운로드
export function Header() {
  return (
    <header className="flex h-11 items-center gap-4 border-b border-black/10 bg-window px-4 text-sm font-semibold whitespace-nowrap sm:gap-7 sm:px-6">
      <Link href="/" className="font-black">
        LOGO
      </Link>
      <nav aria-label="주요 메뉴" className="flex gap-4 sm:gap-7">
        {navLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="underline-offset-4 hover:underline"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <Link href="/login" className="underline-offset-4 hover:underline">
          로그인
        </Link>
        <Link
          href="/#download"
          className="rounded-md bg-accent px-3 py-1.5 font-bold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          다운로드
        </Link>
      </div>
    </header>
  );
}
