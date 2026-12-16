import type { Metadata } from "next";
import { DeskPage } from "@/components/Desk";

export const metadata: Metadata = { title: "더 알아보기" };

export default function AboutPage() {
  return (
    <DeskPage title="더 알아보기" windowTitle="더 알아보기 — 문서">
      <p className="mt-4 max-w-[65ch] text-foreground/60">
        TODO: 기능 소개 (검색 노출용 텍스트 위주)
      </p>
    </DeskPage>
  );
}
