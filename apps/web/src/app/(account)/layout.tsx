import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

// 로그인 필요 페이지. 접근 제어는 src/proxy.ts에서 합니다.
export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
}
