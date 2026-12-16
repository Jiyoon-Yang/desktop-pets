import type { Metadata } from "next";
import Link from "next/link";
import { DeskPage, primaryButton, textLink } from "@/components/Desk";

export const metadata: Metadata = { title: "결제 완료" };

export default function CheckoutSuccessPage() {
  return (
    <DeskPage
      title="결제 완료"
      sitter="chick"
      width="max-w-xl"
      status={
        <>
          <Link href="/mypage" className={textLink}>
            마이페이지
          </Link>
          <Link href="/#download" className={primaryButton}>
            앱 받기
          </Link>
        </>
      }
    >
      <p className="mt-4 text-foreground/60">
        TODO: 서버에서 결제 승인 후 구매 완료 안내
      </p>
    </DeskPage>
  );
}
