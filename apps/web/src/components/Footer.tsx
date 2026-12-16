import Link from "next/link";
import { legalLinks, site } from "@/lib/site";

// PG 심사용 사업자 정보 푸터. 모든 공개 페이지에 노출되어야 합니다.
export function Footer() {
  const b = site.business;
  const info = [
    b.companyName,
    `대표 ${b.ceo}`,
    `개인정보보호책임자 ${b.privacyOfficer}`,
    `이메일 ${b.email}`,
    `사업자등록번호 ${b.businessNumber}`,
    b.address,
    b.phone,
    `통신판매업신고번호 ${b.mailOrderNumber}`,
  ];

  return (
    <footer className="mt-auto bg-desk-deep px-6 py-8 text-xs text-white/80">
      <nav
        aria-label="약관"
        className="mb-4 flex gap-4 font-semibold text-white"
      >
        {legalLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="flex flex-wrap gap-x-3 gap-y-1">
        {info.map((text, i) => (
          <span key={i}>{text}</span>
        ))}
      </p>
      <p className="mt-4">© 2026 {site.name}. All rights reserved.</p>
    </footer>
  );
}
