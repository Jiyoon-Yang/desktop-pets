import type { Metadata } from "next";
import { DeskPage } from "@/components/Desk";

export const metadata: Metadata = { title: "개인정보처리방침" };

export default function PrivacyPage() {
  return (
    <DeskPage title="개인정보처리방침" windowTitle="개인정보처리방침 — 문서">
      <p className="mt-4 max-w-[65ch] text-foreground/60">
        TODO: 수집 항목, 이용 목적, 보관 기간, 개인정보보호책임자 (법률 검토
        필요)
      </p>
    </DeskPage>
  );
}
