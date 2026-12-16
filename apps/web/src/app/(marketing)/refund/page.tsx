import type { Metadata } from "next";
import { DeskPage } from "@/components/Desk";

export const metadata: Metadata = { title: "환불정책" };

export default function RefundPage() {
  return (
    <DeskPage title="환불정책" windowTitle="환불정책 — 문서">
      <p className="mt-4 max-w-[65ch] text-foreground/60">
        TODO: 환불 기준과 디지털 콘텐츠 청약철회 제한 사항 (법률 검토 필요)
      </p>
    </DeskPage>
  );
}
