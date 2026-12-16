import type { Metadata } from "next";
import Link from "next/link";
import { DeskPage, textLink } from "@/components/Desk";

export const metadata: Metadata = { title: "결제 실패" };

export default function CheckoutFailPage() {
  return (
    <DeskPage
      title="결제 실패"
      width="max-w-xl"
      status={
        <>
          <p className="text-sm">결제가 되지 않았어요</p>
          <Link href="/shop" className={textLink}>
            상점으로 돌아가기
          </Link>
        </>
      }
    >
      <p className="mt-4 text-foreground/60">TODO: 실패 사유 표시, 다시 시도</p>
    </DeskPage>
  );
}
