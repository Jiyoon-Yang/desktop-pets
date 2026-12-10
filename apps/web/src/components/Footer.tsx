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
    <footer className="mt-auto border-t border-foreground/10 px-6 py-8 text-xs text-foreground/60">
      <nav className="mb-4 flex gap-4">
        {legalLinks.map((l) => (
          <Link key={l.href} href={l.href}>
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
