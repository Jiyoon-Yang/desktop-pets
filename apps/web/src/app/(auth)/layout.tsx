import { Footer } from "@/components/Footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="flex flex-1 items-center justify-center px-6">
        {children}
      </main>
      <Footer />
    </>
  );
}
