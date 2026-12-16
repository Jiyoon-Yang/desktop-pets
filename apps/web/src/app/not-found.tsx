import Link from "next/link";
import { DeskPage, primaryButton, textLink } from "@/components/Desk";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col">
      <DeskPage
        title="페이지를 찾을 수 없어요"
        windowTitle="길을 잃었어요"
        sitter="raccoon"
        width="max-w-xl"
        status={
          <>
            <Link href="/" className={textLink}>
              홈으로
            </Link>
            <Link href="/shop" className={primaryButton}>
              상점 구경하기
            </Link>
          </>
        }
      >
        <p className="mt-4 text-foreground/70">
          주소가 바뀌었거나 없는 페이지예요.
        </p>
      </DeskPage>
    </main>
  );
}
