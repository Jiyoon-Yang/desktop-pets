import type { Metadata } from "next";
import Link from "next/link";
import { DeskPage, textLink } from "@/components/Desk";

export const metadata: Metadata = { title: "회원가입" };

export default function JoinPage() {
  return (
    <DeskPage
      title="회원가입"
      sitter="dog"
      width="max-w-md"
      status={
        <>
          <p className="text-sm">이미 계정이 있어요?</p>
          <Link href="/login" className={textLink}>
            로그인
          </Link>
        </>
      }
    >
      <p className="mt-4 text-foreground/60">TODO: 회원가입 폼, 약관 동의</p>
    </DeskPage>
  );
}
