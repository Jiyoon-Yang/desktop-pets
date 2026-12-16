import type { Metadata } from "next";
import Link from "next/link";
import { DeskPage, textLink } from "@/components/Desk";

export const metadata: Metadata = { title: "마이페이지" };

export default function MyPage() {
  return (
    <DeskPage
      title="마이페이지"
      sitter="bear"
      status={
        <>
          <p className="text-sm">내가 데려온 친구들</p>
          <Link href="/shop" className={textLink}>
            상점 구경하기
          </Link>
        </>
      }
    >
      <p className="mt-4 text-foreground/60">
        TODO: 구매 내역, 라이선스 상태, 앱 다운로드
      </p>
    </DeskPage>
  );
}
