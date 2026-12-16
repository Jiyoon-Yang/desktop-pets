import type { Metadata } from "next";
import Link from "next/link";
import { DeskPage, textLink } from "@/components/Desk";

export const metadata: Metadata = { title: "로그인" };

export default function LoginPage() {
  return (
    <DeskPage
      title="로그인"
      sitter="cat"
      width="max-w-md"
      status={
        <>
          <p className="text-sm">처음 오셨어요?</p>
          <Link href="/join" className={textLink}>
            회원가입
          </Link>
        </>
      }
    >
      <p className="mt-4 text-foreground/60">
        TODO: 로그인 폼 (인증 API는 백엔드)
      </p>
    </DeskPage>
  );
}
