import type { Metadata } from "next";
import { DeskPage } from "@/components/Desk";

export const metadata: Metadata = { title: "이용약관" };

export default function TermsPage() {
  return (
    <DeskPage title="이용약관" windowTitle="이용약관 — 문서">
      <p className="mt-4 max-w-[65ch] text-foreground/60">
        TODO: 약관 본문 (법률 검토 필요)
      </p>
    </DeskPage>
  );
}
